import React from "react";
import Select, { components } from "react-select";
import { Icon } from "@iconify/react";

//set up theme and custom styles to override react-select default styles
function customTheme(theme) {
  return {
    ...theme,
    colors: {
      ...theme.colors,
      primary25: "#1f6feb",
      primary: "#1f6feb",
      neutral0: "white",
      neutral80: "#8b949e",
      neutral50: "#8b949e",
      neutral20: "#8b949e",
    },
    control: (provided) => ({
      ...provided,
    }),
  };
}

//replace default react-select dropdown icon with custom one
const DropdownIndicator = (props) => {
  return (
    <components.DropdownIndicator {...props}>
      <Icon icon="ant-design:caret-down-filled" width={12} />
    </components.DropdownIndicator>
  );
};

const customStyles = {
  control: (css) => ({
    ...css,
    border: "none",
    backgroundColor: "transparent",
    display: "flex",
  }),
  menu: ({ width, ...css }) => ({
    ...css,
    width: "max-content",
  }),
  option: (css) => ({ ...css, width: 150 }),
  indicatorSeparator: () => ({}),
};

//The languages come from the listed repos, so every option has a result
const RepoFilters = ({ languages, onLanguageChange }) => {
  const options = [
    { label: "Any language", value: "" },
    ...languages.map((language) => ({ label: language, value: language })),
  ];
  return (
    <div className="text-sm mt-3 sm:mt-0 md:mt-0" style={{ width: "160px" }}>
      <Select
        aria-label="Language"
        classNamePrefix="react-select"
        components={{ DropdownIndicator }}
        styles={customStyles}
        isSearchable
        theme={customTheme}
        options={[{ label: "Select a language", options }]}
        onChange={(option) => onLanguageChange(option.value)}
        placeholder="Language: Any"
      />
    </div>
  );
};

export default RepoFilters;
