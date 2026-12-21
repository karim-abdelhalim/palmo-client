import { DashboardStatsDto } from "@/features/dashboard/dashboard.validation";
import { handelDay } from "@/lib/utils";
import CustomForm from "../../../components/form/custom-form";
import { InputType } from "@/components/form/custom-input";

interface FilterDateFromProps {
  defaultValues?: DashboardStatsDto;
  onSubmit: (data: DashboardStatsDto) => void;
}

export default function FilterDateFrom({
  defaultValues,
  onSubmit,
}: FilterDateFromProps) {
  return (
    <CustomForm
      title="تصفية حسب التاريخ"
      description="حدد الفترة الزمنية لعرض الإحصائيات"
      storageKey="dashboard-date-filter"
      defaultValues={{
        startDate: handelDay(new Date(), "start"),
        endDate: handelDay(new Date(), "end"),
        ...defaultValues,
      }}
      inputs={[
        {
          name: "startDate",
          label: "من تاريخ",
          type: InputType.DATE,
        },
        {
          name: "endDate",
          label: "إلى تاريخ",
          type: InputType.DATE,
        },
      ]}
      onSubmit={onSubmit}
      submitText="تطبيق الفلتر"
    />
  );
}
