/*
// Usage Example:
// 1. Initialize the tool
const commentsTool = new CommentsTool(chartContainer, chart);

// 2. Add comments programmatically
commentsTool.addComment({
    x: chart.timeScale().timeToCoordinate(timestamp),
    y: 50  // vertical position from top
});

// 3. To add comments by interaction:
// - Double click anywhere on the chart
// - Fill in the popup form
// - Select impact level
// - Click Add

// 4. To remove the tool
commentsTool.destroy();
*/

class CommentsTool {
    constructor(container, chart) {
        this.container = container;
        this.chart = chart;
        this.comments = new Map();
        this.selectedComment = null;
        this.visible = true;
        this.createUI();
        this.bindEvents();
    }

    createUI() {
        // Create container for comments
        this.commentContainer = document.createElement('div');
        this.commentContainer.style.position = 'absolute';
        this.commentContainer.style.zIndex = '2';
        this.container.appendChild(this.commentContainer);
    }

    createCommentElement(comment) {
        const el = document.createElement('div');
        el.className = 'chart-comment';
        el.style.cssText = `
            position: absolute;
            background: ${this.getImpactColor(comment.impact)};
            padding: 8px 12px;
            border-radius: 4px;
            max-width: 200px;
            font-size: 12px;
            color: #fff;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            user-select: none;
        `;

        // Title with impact indicator
        const title = document.createElement('div');
        title.style.cssText = 'font-weight: bold; margin-bottom: 4px;';
        title.textContent = comment.title;

        // Impact indicator
        const impact = document.createElement('span');
        impact.style.cssText = `
            display: inline-block;
            margin-left: 6px;
            padding: 2px 6px;
            border-radius: 3px;
            font-size: 10px;
            background: rgba(255,255,255,0.2);
        `;
        impact.textContent = comment.impact.toUpperCase();
        title.appendChild(impact);

        // Time
        const time = document.createElement('div');
        time.style.cssText = 'font-size: 11px; opacity: 0.8;';
        time.textContent = new Date(comment.time * 1000).toLocaleString();

        // Description
        const desc = document.createElement('div');
        desc.style.cssText = 'margin-top: 4px;';
        desc.textContent = comment.description;

        el.appendChild(title);
        el.appendChild(time);
        el.appendChild(desc);

        return el;
    }

    getImpactColor(impact) {
        const colors = {
            high: '#ff4444',
            medium: '#ffaa00',
            low: '#00aa00',
            info: '#2196F3'
        };
        return colors[impact.toLowerCase()] || colors.info;
    }

    addComment(options = {}) {
        const dialog = this.createCommentDialog();
        dialog.onsubmit = (data) => {
            const comment = {
                id: Date.now(),
                time: this.chart.timeScale().coordinateToTime(options.x) || Math.floor(Date.now() / 1000),
                title: data.title,
                description: data.description,
                impact: data.impact,
                coordinates: {
                    x: options.x,
                    y: options.y
                }
            };
            
            this.comments.set(comment.id, comment);
            this.renderComment(comment);
        };
    }

    createCommentDialog() {
        const dialog = document.createElement('div');
        dialog.className = 'chart-comment-dialog';
        dialog.innerHTML = `
            <div style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: #fff;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 1000;
                min-width: 300px;
            ">
                <h3 style="margin: 0 0 16px 0;">Add Event/News</h3>
                <form id="commentForm">
                    <div style="margin-bottom: 12px;">
                        <label style="display: block; margin-bottom: 4px;">Title</label>
                        <input type="text" id="commentTitle" style="width: 100%; padding: 6px;" required>
                    </div>
                    <div style="margin-bottom: 12px;">
                        <label style="display: block; margin-bottom: 4px;">Description</label>
                        <textarea id="commentDesc" style="width: 100%; padding: 6px;" rows="3" required></textarea>
                    </div>
                    <div style="margin-bottom: 12px;">
                        <label style="display: block; margin-bottom: 4px;">Impact</label>
                        <select id="commentImpact" style="width: 100%; padding: 6px;">
                            <option value="high">High Impact</option>
                            <option value="medium">Medium Impact</option>
                            <option value="low">Low Impact</option>
                            <option value="info">Information</option>
                        </select>
                    </div>
                    <div style="text-align: right;">
                        <button type="button" id="cancelComment" style="margin-right: 8px;">Cancel</button>
                        <button type="submit">Add</button>
                    </div>
                </form>
            </div>
        `;

        document.body.appendChild(dialog);

        const form = dialog.querySelector('#commentForm');
        const cancelBtn = dialog.querySelector('#cancelComment');

        cancelBtn.onclick = () => document.body.removeChild(dialog);

        return {
            onsubmit: null,
            element: dialog,
            form: form,
            close: () => document.body.removeChild(dialog)
        };
    }

    renderComment(comment) {
        const el = this.createCommentElement(comment);
        const coords = this.getScreenCoordinates(comment);
        
        el.style.left = `${coords.x}px`;
        el.style.top = `${coords.y}px`;
        
        this.commentContainer.appendChild(el);
        
        // Store reference to DOM element
        comment.element = el;
        
        // Add event listeners
        el.onclick = (e) => {
            e.stopPropagation();
            this.selectComment(comment);
        };
    }

    getScreenCoordinates(comment) {
        const x = this.chart.timeScale().timeToCoordinate(comment.time);
        const y = 50; // Fixed position from top, can be modified based on needs
        return { x, y };
    }

    selectComment(comment) {
        if (this.selectedComment) {
            this.selectedComment.element.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
        }
        this.selectedComment = comment;
        comment.element.style.boxShadow = '0 0 0 2px #1E88E5';
    }

    bindEvents() {
        // Handle chart scaling and scrolling
        this.chart.timeScale().subscribeVisibleLogicalRangeChange(() => {
            this.comments.forEach(comment => {
                if (comment.element) {
                    const coords = this.getScreenCoordinates(comment);
                    comment.element.style.left = `${coords.x}px`;
                }
            });
        });

        // Add comment on double click
        this.container.addEventListener('dblclick', (e) => {
            const rect = this.container.getBoundingClientRect();
            this.addComment({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            });
        });
    }

    destroy() {
        this.visible = false;
        this.comments.clear();
        if (this.commentContainer) {
            this.container.removeChild(this.commentContainer);
        }
    }
}

export default CommentsTool;
