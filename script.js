// The JSON data provided in the assignment
const assignmentData = {
    "title": "Technical Project Management",
    "description": "<p>Have you ever thought, Pareto's Law can be applied to cooking? Your thinking starts when you start thinking beyond your thinking.</p>",
    "tasks": [
        {
            "task_title": "Explore the world of management",
            "assets": [
                {
                    "asset_id": 1,
                    "asset_title": "Technical Project Management",
                    "asset_description": "Story of Alignment\r\nScope of Agility\r\nSpecific Accountable \r\nStaggering Approach\r\n\r\n",
                    "asset_content": "https://www.youtube.com/embed/TiMRwri1xJ8",
                    "asset_type": "display_asset",
                    "asset_content_type": "video"
                },
                {
                    "asset_id": 2,
                    "asset_title": "Threadbuild",
                    "asset_description": "Watch the video and thread build, and jot out key threads while watching that video.",
                    "asset_content": " ",
                    "asset_type": "input_asset",
                    "asset_content_type": "threadbuilder"
                },
                {
                    "asset_id": 3,
                    "asset_title": "Structure your pointers",
                    "asset_description": "Write a 400-500 word article, from your thread. Publish your understanding, and showcase your understanding to the entire world.",
                    "asset_content": " ",
                    "asset_type": "input_asset",
                    "asset_content_type": "article"
                },
                {
                    "asset_id": 4,
                    "asset_title": "4SA Method",
                    "asset_description": "To bring more discussion.",
                    "asset_content": "https://dtthon.deepthought.education/sharer?id=01aa3cff-db8e-8d9d-afc0-167171593787",
                    "asset_type": "display_asset",
                    "asset_content_type": "article"
                }
            ]
        }
    ]
};

// Select the sidebar elements
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggle-btn');
const arrowIcon = toggleBtn.querySelector('i');

// Handle sidebar collapsing
toggleBtn.addEventListener('click', function() {
    sidebar.classList.toggle('closed');
    
    // Change the arrow direction
    if (sidebar.classList.contains('closed')) {
        arrowIcon.classList.remove('fa-arrow-right');
        arrowIcon.classList.add('fa-arrow-left');
    } else {
        arrowIcon.classList.remove('fa-arrow-left');
        arrowIcon.classList.add('fa-arrow-right');
    }
});

// Function to load the data onto the page
function renderPage() {
    
    // 1. Set the top titles
    const projectTitle = document.getElementById('main-title');
    const taskTitle = document.getElementById('task-title');
    const taskDesc = document.getElementById('task-description');

    // Getting the first task from the data
    const currentTask = assignmentData.tasks[0];

    projectTitle.innerText = assignmentData.title;
    taskTitle.innerText = currentTask.task_title;
    taskDesc.innerHTML = assignmentData.description;

    // 2. Loop through the assets to create cards
    const container = document.getElementById('cards-container');
    const journeyList = document.getElementById('journey-list');

    currentTask.assets.forEach(function(asset) {
        
        // Add item to the sidebar list
        const listItem = document.createElement('li');
        listItem.innerText = asset.asset_title;
        journeyList.appendChild(listItem);

        // Create the card element
        const card = document.createElement('div');
        card.classList.add('card');

        // Prepare the content inside based on type
        let assetInnerHtml = '';

        // Check if it's a video
        if (asset.asset_content_type === 'video') {
            assetInnerHtml = `<iframe src="${asset.asset_content}" allowfullscreen></iframe>`;
        } 
        // Check if it's a threadbuilder
        else if (asset.asset_content_type === 'threadbuilder') {
            assetInnerHtml = `
                <div class="thread-box">
                    <div class="thread-top">
                        <span>Thread A</span>
                    </div>
                    <div class="thread-inputs">
                        <textarea placeholder="Sub thread 1"></textarea>
                        <textarea placeholder="Sub interpretation 1"></textarea>
                    </div>
                </div>
            `;
        }
        // Check if it's an article
        else if (asset.asset_content_type === 'article') {
            // Some articles are for reading, some for writing
            if (asset.asset_type === 'input_asset') {
                assetInnerHtml = `
                    <div class="input-group">
                        <label>Title</label>
                        <input type="text">
                        <label>Content</label>
                        <textarea rows="5"></textarea>
                    </div>
                `;
            } else {
                assetInnerHtml = `
                    <div style="padding: 15px;">
                        <a href="${asset.asset_content}" target="_blank" style="color: blue; text-decoration: underline;">
                            Read More
                        </a>
                    </div>
                `;
            }
        }

        // Put everything together inside the card
        card.innerHTML = `
            <div class="card-head">
                <span>${asset.asset_title}</span>
                <i class="fas fa-info-circle"></i>
            </div>
            <div class="card-body">
                <div class="card-desc">
                    <p><strong>Description:</strong> ${asset.asset_description}</p>
                </div>
                ${assetInnerHtml}
            </div>
        `;

        // Add the card to the main container
        container.appendChild(card);
    });
}

// Run the function when the page loads
renderPage();