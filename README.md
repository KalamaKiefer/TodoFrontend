# **Todo App Frontend**

This is the frontend of a Todo List application built with **Next.js**, **TypeScript**, **React** and **Tailwind CSS**. Users can view, create, edit, complete, and delete tasks.

---

## **Features**

* Home view showing all tasks
* Task summary: total tasks & completed tasks
* Create and edit tasks with title & color
* Mark tasks as completed/uncompleted
* Delete tasks with confirmation
* Responsive design using Tailwind CSS

---

## **Prerequisites**

* Node.js v18+
* npm or yarn
* Backend API running (Express + Prisma + MySQL)

> Make sure the backend is running and accessible at the endpoint specified in your frontend fetch calls (default: `http://localhost:4000/tasks`).

---

## **Setup**

### **Clone the repository**

```bash
git clone <frontend-repo-url>
cd todo-frontend
```

### **Install dependencies**

```bash
npm install
# or
yarn install
```

### **Run the development server**

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## **Folder Structure**

```
/components  - Reusable UI components (TaskGrid, TaskCard, etc.)
/app         - Next.js App Router pages
/lib         - Types
/icons       - Tsx Icon Components
```

---

## **Scripts**

| Script | Description                   |
| ------ | ----------------------------- |
| dev    | Starts the development server |
| build  | Builds the production version |
| start  | Runs the built production app |

---

## **Notes**

* Tailwind CSS is used for all styling, variables added in globals.css.
* Fetch requests are made to the backend API. Make sure the backend is running before starting the frontend.
* Task updates, create, edits and deletes trigger state updates in the frontend automatically in Home page.
