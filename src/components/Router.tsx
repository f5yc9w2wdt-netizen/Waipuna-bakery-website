import React, { createContext, useContext, useState, useEffect } from "react";

export type Route = "/" | "/menu" | "/about" | "/reviews" | "/visit";

interface RouterContextType {
  currentRoute: Route;
  navigate: (to: Route) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentRoute, setCurrentRoute] = useState<Route>("/");

  useEffect(() => {
    // Determine the initial route from the browser address bar
    const path = window.location.pathname as Route;
    if (["/", "/menu", "/about", "/reviews", "/visit"].includes(path)) {
      setCurrentRoute(path);
    } else {
      setCurrentRoute("/");
    }

    const handlePopState = () => {
      const currentPath = window.location.pathname as Route;
      if (["/", "/menu", "/about", "/reviews", "/visit"].includes(currentPath)) {
        setCurrentRoute(currentPath);
      } else {
        setCurrentRoute("/");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (to: Route) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, "", to);
      setCurrentRoute(to);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  return (
    <RouterContext.Provider value={{ currentRoute, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error("useRouter must be used within a RouterProvider");
  }
  return context;
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: Route;
  children: React.ReactNode;
  className?: string;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  [key: string]: any;
}

export function Link({ to, children, ...props }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
