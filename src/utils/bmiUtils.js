// src/sections/calculators/BMI/bmiUtils.js

export const calculateBMI = (
  height,
  weight
) => {
  if (!height || !weight) return 0;

  const h = height / 100;

  return (
    weight /
    (h * h)
  ).toFixed(1);
};

export const getBMICategory = (
  bmi,
  theme
) => {
  if (bmi < 18.5) {
    return {
      label: "UNDERWEIGHT",
      color: theme.palette.info.main,
    };
  }

  if (bmi < 25) {
    return {
      label: "NORMAL",
      color:
        theme.palette.success.main,
    };
  }

  if (bmi < 30) {
    return {
      label: "OVERWEIGHT",
      color:
        theme.palette.warning.main,
    };
  }

  return {
    label: "OBESE",
    color: theme.palette.error.main,
  };
};