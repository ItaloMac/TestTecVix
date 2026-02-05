import React, { useEffect, useState } from "react";
import { ModalSimple } from "../../../components/Modal/ModalSimple";
import { useTranslation } from "react-i18next";
import { Stack } from "@mui/material";
import { TextRob16FontL } from "../../../components/TextL";
import { useZTheme } from "../../../stores/useZTheme";
import { CTAsDoubleButtons } from "../../../components/Buttons/CTAsDoubleButtons";
import { useVmResource } from "../../../hooks/useVmResource";
import { AbsoluteBackDrop } from "../../../components/AbsoluteBackDrop";
import { StopCircleIcon } from "../../../icons/StopCircleIcon";
import { toast } from "react-toastify";

interface IProps {
  idVM: number;
  vmName?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ModalStopVM = ({ idVM, onConfirm, onCancel, vmName }: IProps) => {
  const { mode, theme } = useZTheme();
  const { t } = useTranslation();

  const { isLoading, stopVm } = useVmResource();

  const [vmID, setVmID] = useState(idVM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = async () => {
    if (!vmID) {
      console.error("ID da VM não está definido");
      return;
    }

    try {
      setIsSubmitting(true);
      await stopVm(vmID);
      toast.success(t("myVMs.alerts.successStop"));
      onConfirm();
    } catch (error) {
      console.error("Erro ao parar VM:", error);
      toast.error(t("myVMs.alerts.errorStop"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (!isSubmitting) {
      setVmID(0);
      onCancel();
    }
  };

  useEffect(() => {
    if (idVM !== vmID) {
      setVmID(idVM);
    }
  }, [idVM, vmID]);

  const showLoading = isLoading || isSubmitting;

  return (
    <>
      {showLoading && <AbsoluteBackDrop open={showLoading} />}

      <ModalSimple
        sx={{
          maxWidth: "600px",
          minWidth: "400px",
        }}
        open={Boolean(vmID)}
        onClose={!isSubmitting ? handleCancel : undefined}
        title={
          <Stack
            sx={{
              flexDirection: "row",
              gap: "8px",
              alignItems: "center",
            }}
          >
            <StopCircleIcon fill={theme[mode].lightRed} />
            <TextRob16FontL
              sx={{
                color: theme[mode].primary,
                fontWeight: "500",
                lineHeight: "16px",
              }}
            ></TextRob16FontL>
          </Stack>
        }
        content={
          <Stack sx={{ gap: "16px" }}>
            <TextRob16FontL
              sx={{
                color: theme[mode].primary,
                fontWeight: "400",
                lineHeight: "20px",
              }}
            >
              <span
                style={{
                  marginLeft: "8px",
                  color: theme[mode].gray,
                  fontWeight: "600",
                  lineHeight: "20px",
                }}
              >
                {`#${vmID}${vmName ? ` - ${vmName}` : ""}`}
              </span>
            </TextRob16FontL>

            <CTAsDoubleButtons
              labelSave={
                isSubmitting
                  ? t("myVMs.alerts.stopping")
                  : t("myVMs.alerts.confirm")
              }
              labelRestore={t("myVMs.alerts.cancel")}
              handleRestore={handleCancel}
              handleSave={handleConfirm}
              sxButtonSave={{
                background: isSubmitting ? theme[mode].gray : theme[mode].blue,
                color: theme[mode].btnText,
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? "not-allowed" : "pointer",
                "&:hover": {
                  background: isSubmitting
                    ? theme[mode].gray
                    : theme[mode].blueDark,
                },
              }}
              sxButtonRestore={{
                color: isSubmitting ? theme[mode].gray : theme[mode].blueDark,
                borderColor: isSubmitting
                  ? theme[mode].gray
                  : theme[mode].blueDark,
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? "not-allowed" : "pointer",
                "&:hover": {
                  borderColor: isSubmitting
                    ? theme[mode].gray
                    : theme[mode].blue,
                  color: isSubmitting ? theme[mode].gray : theme[mode].blue,
                },
              }}
            />
          </Stack>
        }
      />
    </>
  );
};
