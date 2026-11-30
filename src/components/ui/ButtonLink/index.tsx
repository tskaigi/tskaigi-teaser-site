import styles from "./index.module.css";

type ButtonLinkProps = {
  children: React.ReactNode;
  href: string;
};

const ButtonLink = ({ children, href }: ButtonLinkProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles["button"]}
    >
      {children}
    </a>
  );
};

export default ButtonLink;
