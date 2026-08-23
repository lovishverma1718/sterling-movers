export const scrollToSection = (sectionId: string) => {
  const cleanId = sectionId.replace(/^#/, '');
  const element = document.getElementById(cleanId);
  
  if (element) {
    const yOffset = -90; // account for sticky header height
    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
};
