export interface NavLink {
  name: string;
  path: string;
}

export interface NavItem {
  name: string;
  url: string;
  icon: React.ReactNode;
  links?: NavLink[];
}