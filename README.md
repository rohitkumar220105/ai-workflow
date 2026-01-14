# 🤖 AI Workflow Builder

A powerful **no-code / low-code AI workflow builder** that empowers users to visually design, validate, and execute sophisticated AI pipelines through an intuitive drag-and-drop interface.

The application features a React-based frontend for interactive workflow composition and a FastAPI backend that dynamically executes workflows using a robust, modular execution engine with graph-based processing.

---

## ✨ Features

### Frontend (React + React Flow)
- **Visual Workflow Builder**: Drag-and-drop interface for intuitive workflow composition
- **Custom Nodes**:
  - User Query Input
  - Knowledge Base Integration (optional)
  - LLM Processing
  - Output Display
- **Visual Connections**: Connect nodes seamlessly using edges
- **Intelligent Validation**:
  - Ensures correct execution order
  - Prevents cycles and invalid graph configurations
- **Workflow Persistence**: Save and load workflows as JSON
- **Real-time Execution**: Execute workflows and display results instantly

### Backend (FastAPI)
- **RESTful API**: Clean, well-structured API endpoints
- **Graph-based Execution Engine**: Advanced workflow orchestration using node-edge traversal
- **LLM Abstraction Layer**: Flexible provider support (mock + real OpenAI)
- **CORS Support**: Seamless frontend-backend communication
- **Modular Architecture**: Clear separation of concerns (API / services / database)
- **Data Validation**: Pydantic models for robust request/response handling

---

## 🔧 Workflow Architecture

### Execution Pattern
The workflow follows a linear processing pipeline:
1. **User Query** → Input generation
2. **Knowledge Base** (optional) → Context retrieval
3. **LLM** → Intelligent processing
4. **Output** → Result delivery

### Validation Rules
- Exactly **one** User Query node (workflow entry point)
- Exactly **one** LLM node (core processing)
- Exactly **one** Output node (workflow exit point)
- Knowledge Base node is **optional**
- Acyclic graph structure (no cycles or branching)

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- React Flow
- JavaScript (ES6+)

### Backend
- FastAPI
- Uvicorn
- Pydantic
- Python 3.x
- (Optional) OpenAI API
- (Optional) ChromaDB for embeddings

---

## 📁 Project Structure

```
ai-workflow-builder/
├── backend/                          # FastAPI backend
│   ├── app/
│   │   ├── api/                     # REST endpoints
│   │   │   ├── chat.py
│   │   │   ├── embeddings.py
│   │   │   ├── upload.py
│   │   │   └── workflow.py
│   │   ├── core/                    # Core configurations
│   │   │   ├── config.py
│   │   │   └── llm.py
│   │   ├── db/                      # Database models
│   │   │   ├── database.py
│   │   │   └── models.py
│   │   ├── services/                # Business logic
│   │   │   ├── chroma_service.py
│   │   │   ├── knowledge_base.py
│   │   │   ├── llm.py
│   │   │   ├── pdf_service.py
│   │   │   ├── serp_service.py
│   │   │   └── workflow_executor.py
│   │   └── main.py                  # Application entry point
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/                         # React + Vite frontend
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── ChatModal.jsx
│   │   │   ├── ConfigPanel.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── WorkflowCanvas.jsx
│   │   │   └── nodes/               # Custom workflow nodes
│   │   ├── pages/
│   │   │   └── Builder.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── Dockerfile
│
├── docker-compose.yml              # Multi-container orchestration
├── README.md
└── .env.example                    # Environment configuration template
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ & npm
- Python 3.8+
- Docker & Docker Compose (optional)

### 1. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload
```

The backend will be available at `http://localhost:8000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 3. Optional: Using Docker

```bash
# Build and run both services
docker-compose up --build
```

---

## ⚙️ Configuration

### Environment Variables
Create a `.env` file in the `backend/` directory:

```env
# For OpenAI integration (optional)
OPENAI_API_KEY=your_api_key_here

# Database configuration (if using real database)
DATABASE_URL=sqlite:///./test.db
```

**Note**: The application includes a mock LLM implementation for stable testing and cost control. To switch to real OpenAI:
1. Add your API key to `.env`
2. Uncomment the production code in `backend/app/services/llm.py`

---

## 📡 API Documentation

### Execute Workflow
**Endpoint**: `POST /workflow/run`

**Request**:
```json
{
  "workflow": {
    "nodes": [
      {
        "id": "user-query-1",
        "type": "userQuery",
        "data": { "label": "User Query" },
        "position": { "x": 0, "y": 0 }
      },
      {
        "id": "llm-1",
        "type": "llm",
        "data": { "label": "LLM" },
        "position": { "x": 200, "y": 0 }
      },
      {
        "id": "output-1",
        "type": "output",
        "data": { "label": "Output" },
        "position": { "x": 400, "y": 0 }
      }
    ],
    "edges": [
      { "id": "e1", "source": "user-query-1", "target": "llm-1" },
      { "id": "e2", "source": "llm-1", "target": "output-1" }
    ]
  },
  "query": "Explain the concept of a workflow engine"
}
```

**Response**:
```json
{
  "response": {
    "answer": "A workflow engine is a software system that...",
    "context_used": null
  }
}
```

---

## 🎯 Usage Demo

1. **Create Workflow**: Drag nodes from the sidebar onto the canvas
2. **Connect Nodes**: Click and drag from one node to another to create edges
3. **Validate**: The system automatically validates the workflow structure
4. **Save**: Click "Save Workflow" to persist as JSON
5. **Execute**: Click "Run Workflow" to process the workflow
6. **View Results**: Output appears in the right panel in real-time

---

## 🏗️ Architecture & Design Decisions

### Why Graph-Based Execution?
- **Flexibility**: Supports various workflow patterns without hard-coded logic
- **Scalability**: Easy to extend with new node types
- **Composability**: Users can create complex pipelines intuitively

### Key Design Principles
1. **Separation of Concerns**: Clear boundaries between API, services, and database layers
2. **Pre-execution Validation**: Catch errors before runtime to improve user experience
3. **LLM Abstraction**: Provider-agnostic implementation for easy switching
4. **Type Safety**: Pydantic models ensure data integrity across API boundaries

### Technology Rationale
| Component | Technology | Reason |
|-----------|-----------|--------|
| Frontend Framework | React | Rich ecosystem, component reusability |
| Visualization | React Flow | Purpose-built for node-edge workflows |
| Build Tool | Vite | Fast dev experience, modern ES modules |
| Backend Framework | FastAPI | High performance, automatic API docs |
| Type Validation | Pydantic | Runtime type checking, IDE support |
| Async Support | AsyncIO | Non-blocking I/O for scalability |

---

## 🚀 Future Enhancements

- [ ] **Persistence Layer**: Save and load workflows from database
- [ ] **PDF Integration**: Upload PDFs → extract embeddings → vector search
- [ ] **Multi-Provider LLMs**: Support Claude, Gemini, Llama, etc.
- [ ] **Advanced Chat UI**: Conversational interface for workflow outputs
- [ ] **User Authentication**: Secure user accounts and workflow management
- [ ] **Workflow Versioning**: Track and rollback workflow changes
- [ ] **Performance Analytics**: Monitor execution time and resource usage
- [ ] **Conditional Logic**: Support branching and loops in workflows
- [ ] **Custom Node Types**: Let users create domain-specific nodes

---

## 📚 Learning Resources

- [React Flow Documentation](https://reactflow.dev/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

---

## 🔒 Security Considerations

- API keys are stored in environment variables (never committed)
- CORS configuration limits cross-origin requests
- Input validation on all API endpoints via Pydantic
- Type hints prevent common injection attacks


---

## 📄 License

This project is open source and available under the MIT License. See the LICENSE file for more details.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## ❓ FAQ

**Q: Can I use this with other LLM providers?**
A: Yes! The LLM abstraction layer is provider-agnostic. You can implement providers for Claude, Gemini, Llama, etc.

**Q: Is this production-ready?**
A: The core architecture is solid, but you should add authentication, proper error handling, and logging for production use.

**Q: How do I add custom node types?**
A: Create a new React component in `frontend/src/components/nodes/` and register it in the workflow canvas. Then add corresponding backend handlers in `backend/app/services/workflow_executor.py`.

**Q: Can workflows be saved persistently?**
A: Currently, workflows are saved as JSON in the frontend. To persist to a database, implement the database layer in `backend/app/db/models.py` and add endpoints in `backend/app/api/workflow.py`.

---

## 🎉 Project Highlights

- ✅ **Full-Stack Implementation**: Complete frontend and backend
- ✅ **Graph-Based Architecture**: Flexible, scalable workflow execution
- ✅ **Type-Safe**: Leverages FastAPI and Pydantic for robust validation
- ✅ **Clean Code**: Well-organized, modular structure
- ✅ **Documentation**: Comprehensive API and setup documentation
- ✅ **Extensible**: Easy to add new node types and integrations

---

**Built with ❤️ using React, FastAPI, and modern web technologies.**

