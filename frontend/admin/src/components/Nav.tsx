import React from "react";
import classnames from "classnames";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SettingPage from "../containers/SettingPage";
import ElementPage from "../containers/ElementPage";
import PaymentPage from "../containers/PaymentPage";
import PlaidSettingPage from "../containers/PlaidSettingPage";
import PricePage from "../containers/PricePage";
import Email from "../components/Email/Email";
import LogPage from "../components/Log/Log";
import ImportDemoPage from "./ImportDemo/ImportDemo";
import { ROLE } from "../consts/Enum";
import { allowAccess } from "../utils/permission";

enum PageNames {
  Setting = "page.setting.title",
  Emails = "page.emails.title",
  Element = "page.elements.title",
  Products = "page.products.title",
  Prices = "page.prices.title",
  Payments = "page.payments.title",
  Customers = "page.customers.title",
  PlaidSetting = "page.plaid.title",
  ImportDemo = "page.demo.import.title",
  Logs = "page.logs.title",
}

let pages = [
  {
    name: PageNames.Setting,
    path: "/setting",
    component: SettingPage,
    role: ROLE.FREE,
  },
  {
    name: PageNames.Element,
    path: "/elements",
    component: ElementPage,
    role: ROLE.FREE,
  },
  {
    name: PageNames.Prices,
    path: "/prices",
    component: PricePage,
    role: ROLE.PERSONAL,
  },
  {
    name: PageNames.Payments,
    path: "/payments",
    component: PaymentPage,
    role: ROLE.PERFESSIONAL,
  },
  {
    name: PageNames.Emails,
    path: "/emails",
    component: Email,
    role: ROLE.PERFESSIONAL,
  },
  {
    name: PageNames.PlaidSetting,
    path: "/plaid",
    component: PlaidSettingPage,
    role: ROLE.PERFESSIONAL,
  },
  {
    name: PageNames.Logs,
    path: "/logs",
    component: LogPage,
    role: ROLE.FREE,
  },
  {
    name: PageNames.ImportDemo,
    path: "/demo",
    component: ImportDemoPage,
    role: ROLE.FREE,
  },
] as any;

export const Pages = pages;

const Nav = ({ pages }) => {
  const { t } = useTranslation();
  let pathName =
    useLocation().pathname === "/" ? pages[0].path : useLocation().pathname;
  return (
    <h2 className="nav-tab-wrapper">
      {pages.map((page) => {
        const isAllow = allowAccess(page.role);
        const classNames = classnames("nav-tab", {
          "nav-tab-active": pathName.indexOf(page.path) > -1,
          "nav-tab-premium--required": !isAllow,
        });
        return (
          <Link key={page.name} to={page.path} className={classNames}>
            {t(page.name)}
          </Link>
        );
      })}
    </h2>
  );
};

export default Nav;
