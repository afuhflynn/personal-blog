export const Footer = async () => {
  "use cache";
  return (
    <footer className="main-footer">
      <p>&copy; {new Date().getFullYear()} My Personal Blog</p>
    </footer>
  );
};
