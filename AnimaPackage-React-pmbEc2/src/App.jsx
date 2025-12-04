import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { DivWrapper } from "./screens/DivWrapper";
import { DuoDiscussion } from "./screens/DuoDiscussion";
import { DuoDiscussionScreen } from "./screens/DuoDiscussionScreen";
import { DuoDiscussionWrapper } from "./screens/DuoDiscussionWrapper";
import { Frame } from "./screens/Frame";
import { Screen4 } from "./screens/Screen4";
import { Screen5 } from "./screens/Screen5";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <DuoDiscussionScreen />,
  },
  {
    path: "/duo-discussion-2",
    element: <DuoDiscussionScreen />,
  },
  {
    path: "/duo-discussion-1",
    element: <DuoDiscussion />,
  },
  {
    path: "/duo-discussion-3",
    element: <DuoDiscussionWrapper />,
  },
  {
    path: "/duo-discussion-4",
    element: <DivWrapper />,
  },
  {
    path: "/duo-discussion-5",
    element: <Screen4 />,
  },
  {
    path: "/duo-discussion-6",
    element: <Screen5 />,
  },
  {
    path: "/frame-1",
    element: <Frame />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
