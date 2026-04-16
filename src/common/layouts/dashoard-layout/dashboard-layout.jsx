import React from "react";
import { Outlet } from "react-router";

import styles from "./dashboard-layout.module.css";
import { Sidebar } from "../../components/sidebar/sidebar";

export function DashboardLayout() {
  return (
    <div className={styles.container}>
      <div className={styles.sub__container}>
        <Sidebar />

        <main className={styles.main}>
          <div className={styles.sub__main}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
