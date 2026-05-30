import { useState } from "react";
import { IonInput, IonIcon } from "@ionic/react";
import { eyeOutline, eyeOffOutline } from "ionicons/icons";
import type { AutocompleteTypes } from "@ionic/core";

interface FormInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  icon: string;
  type?: "text" | "password" | "email" | "tel";
  autocomplete?: AutocompleteTypes;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  icon,
  type = "text",
  autocomplete,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <div className="input-wrapper">
        <IonIcon icon={icon} className="input-icon" />
        <IonInput
          type={inputType}
          placeholder={placeholder}
          value={value}
          onIonInput={(e) => onChange(e.detail.value!)}
          autocomplete={autocomplete}
          className="custom-input"
        />
        {isPassword && (
          <button
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
            type="button"
            aria-label="Toggle password visibility"
          >
            <IonIcon icon={showPassword ? eyeOffOutline : eyeOutline} />
          </button>
        )}
      </div>
    </div>
  );
};

export default FormInput;