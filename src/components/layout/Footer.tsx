import { profile } from "../../data/profile";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a className="text-link" href={"mailto:" + profile.email}>{profile.email}</a>
      </div>
    </footer>
  );
}
