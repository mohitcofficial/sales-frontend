import SalesDashboard from "@/components/dashboard/SalesDashboard";
import classes from "./page.module.css";

export const metadata = {
  title: "Dashboard",
  keywords:
    "Best Coworking Offices, Coworking Spaces, Virtual Offices, Cheap Coworking Spaces, Cheapest Coworking Space, Coworking Spaces near me",
  description: "Virtualxcel Dashboard Home page",
};

export default function Home() {
  return (
    <div className={classes.container}>
      <div className={classes.marginContainer}>
        <div className={classes.contentContainer}>
          <SalesDashboard />
        </div>
      </div>
    </div>
  );
}
