import React from "react";
import { Link } from "react-router";

import styles from "./sidebar.module.css";

export function Sidebar() {
  return (
    <aside className={styles.container}>
      <Link to="/">Todo</Link>
    </aside>
  );
}
