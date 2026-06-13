// src/utils/bmrUtils.js

export const calculateBMR = ({
  gender,
  weight,
  height,
  age,
}) => {
  if (
    !gender ||
    !weight ||
    !height ||
    !age
  ) {
    return 0;
  }

  // MALE
  if (gender === "male") {
    return Math.round(
      10 * weight +
        6.25 * height -
        5 * age +
        5
    );
  }

  // FEMALE
  return Math.round(
    10 * weight +
      6.25 * height -
      5 * age -
      161
  );
};

// BMR CATEGORY
export const getBMRCategory = (
  bmr,
  theme
) => {
  if (bmr < 1800) {
    return {
      label: "LOW ACTIVITY",

      range: "1,600 - 1,900",

      color:
        theme.palette.info.main,
    };
  }

  if (bmr < 2400) {
    return {
      label: "MODERATE",

      range: "2,000 - 2,400",

      color:
        theme.palette.success
          .main,
    };
  }

  if (bmr < 3000) {
    return {
      label: "ACTIVE",

      range: "2,500 - 3,000",

      color:
        theme.palette.warning
          .main,
    };
  }

  return {
    label: "ATHLETE",

    range: "3000+",

    color:
      theme.palette.error.main,
  };
};