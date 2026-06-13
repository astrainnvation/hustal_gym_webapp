// utils/openWhatsApp.js

export const openWhatsApp = (
  message = "Hello Hustal Gym 👋",
  phone = "917276263946",
) => {
  const encodedMessage = encodeURIComponent(message);

  window.open(`https://wa.me/${phone}?text=${encodedMessage}`, "_blank");
};
