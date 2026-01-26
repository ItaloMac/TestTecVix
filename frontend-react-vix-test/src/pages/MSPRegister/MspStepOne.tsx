import { Stack, Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useZTheme } from "../../stores/useZTheme";
import { useZMspRegisterPage } from "../../stores/useZMspRegisterPage";
import { TextRob16Font1S } from "../../components/Text1S";
import { TextRob12Font2Xs } from "../../components/Text2Xs";
import { InputLabel } from "../../components/Inputs/Input";
import { CheckboxLabel } from "../../components/CheckboxLabel";
import { ActionButton } from "../../components/Buttons/ActionButton";

export const MspStepOne = () => {
  const { t } = useTranslation();
  const { theme, mode } = useZTheme();
  const {
    companyName,
    setCompanyName,
    cnpj,
    setCnpj,
    phone,
    setPhone,
    contactEmail,
    setContactEmail,
    mspDomain,
    setMSPDomain,
    isPoc,
    setIsPoc,
    setActiveStep,
    isEditing,
    enterOnEditing,
  } = useZMspRegisterPage();

  // Validação de email
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validação de CNPJ (formato básico)
  const isValidCnpj = (cnpj: string): boolean => {
    const cleanCnpj = cnpj.replace(/[^\d]/g, "");
    return cleanCnpj.length === 14;
  };

  // Validação de telefone
  const isValidPhone = (phone: string): boolean => {
    const cleanPhone = phone.replace(/[^\d]/g, "");
    return cleanPhone.length >= 10 && cleanPhone.length <= 11;
  };

  // Validação do formulário
  const validateForm = (): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];

    if (!companyName || companyName.trim().length < 3) {
      errors.push(t("mspRegister.errors.companyNameRequired"));
    }

    if (!cnpj || !isValidCnpj(cnpj)) {
      errors.push(t("mspRegister.errors.cnpjInvalid"));
    }

    if (!contactEmail || !isValidEmail(contactEmail)) {
      errors.push(t("mspRegister.errors.emailInvalid"));
    }

    if (phone && !isValidPhone(phone)) {
      errors.push(t("mspRegister.errors.phoneInvalid"));
    }

    if (!mspDomain || mspDomain.trim().length < 3) {
      errors.push(t("mspRegister.errors.domainRequired"));
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  };

  const handleNextStep = () => {
    const { isValid, errors } = validateForm();

    if (!isValid) {
      // Aqui você pode adicionar um toast/snackbar para mostrar os erros
      console.error("Validation errors:", errors);
      return;
    }

    setActiveStep(1);
  };

  // Formatação de CNPJ
  const formatCnpj = (value: string): string => {
    const cleanValue = value.replace(/[^\d]/g, "");
    if (cleanValue.length <= 14) {
      return cleanValue
        .replace(/(\d{2})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1/$2")
        .replace(/(\d{4})(\d)/, "$1-$2");
    }
    return value;
  };

  // Formatação de telefone
  const formatPhone = (value: string): string => {
    const cleanValue = value.replace(/[^\d]/g, "");
    if (cleanValue.length <= 11) {
      if (cleanValue.length <= 10) {
        return cleanValue
          .replace(/(\d{2})(\d)/, "($1) $2")
          .replace(/(\d{4})(\d)/, "$1-$2");
      }
      return cleanValue
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
    }
    return value;
  };

  const handleCnpjChange = (value: string) => {
    setCnpj(formatCnpj(value));
  };

  const handlePhoneChange = (value: string) => {
    setPhone(formatPhone(value));
  };

  const isFormValid = companyName && cnpj && contactEmail && mspDomain;

  return (
    <Stack
      sx={{
        gap: "24px",
        background: theme[mode].mainBackground,
        padding: "24px",
        borderRadius: "16px",
        maxWidth: "800px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      <Box>
        <TextRob16Font1S sx={{ fontWeight: 500, color: theme[mode].black }}>
          {enterOnEditing || isEditing.length > 0
            ? t("mspRegister.editCompanyInfo")
            : t("mspRegister.companyInfo")}
        </TextRob16Font1S>
        <TextRob12Font2Xs
          sx={{ color: theme[mode].gray, marginTop: "8px" }}
        >
          {t("mspRegister.companyInfoDescription")}
        </TextRob12Font2Xs>
      </Box>

      <Stack sx={{ gap: "16px" }}>
        <InputLabel
          label={t("mspRegister.companyName")}
          value={companyName}
          onChange={setCompanyName}
          placeholder={t("mspRegister.companyNamePlaceholder")}
        />

        <InputLabel
          label={t("mspRegister.cnpj")}
          value={cnpj}
          onChange={handleCnpjChange}
          placeholder="00.000.000/0000-00"
        />

        <InputLabel
          label={t("mspRegister.phone")}
          value={phone}
          onChange={handlePhoneChange}
          placeholder="(00) 00000-0000"
        />

        <InputLabel
          label={t("mspRegister.contactEmail")}
          value={contactEmail}
          onChange={setContactEmail}
          placeholder="contato@empresa.com.br"
          type="email"
        />

        <InputLabel
          label={t("mspRegister.domain")}
          value={mspDomain}
          onChange={setMSPDomain}
          placeholder="empresa.com.br"
        />

        <Box
          sx={{
            padding: "16px",
            background: theme[mode].grayLight,
            borderRadius: "8px",
          }}
        >
          <CheckboxLabel
            label={t("mspRegister.isPoc")}
            checked={isPoc}
            handleChange={() => setIsPoc(!isPoc)}
          />
          {isPoc && (
            <TextRob12Font2Xs
              sx={{
                color: theme[mode].warning,
                marginTop: "8px",
                marginLeft: "32px",
              }}
            >
              {t("mspRegister.pocWarning")}
            </TextRob12Font2Xs>
          )}
        </Box>
      </Stack>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        <ActionButton
          text={t("mspRegister.next")}
          backgroundColor={theme[mode].blue}
          mode={mode}
          onClick={handleNextStep}
          sx={{
            opacity: !isFormValid ? 0.5 : 1,
            cursor: !isFormValid ? "not-allowed" : "pointer",
          }}
        />
      </Box>
    </Stack>
  );
};