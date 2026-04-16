import { createBrowserRouter } from "react-router";

import { Todo } from "../app/todo/todo";
import { DashboardLayout } from "../common/layouts/dashoard-layout/dashboard-layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: Todo,
      },
    ],
  },
]);
