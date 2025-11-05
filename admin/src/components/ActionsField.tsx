import { FC } from "react";
import {
  ShowButton,
  EditButton,
  DeleteButton,
  useRecordContext,
} from "react-admin";

import "./ActionField.css";

const ActionsField: FC = () => {
  const record = useRecordContext();
  if (!record) return null;

  return (
    <div className="container">
      <ShowButton
        record={record}
        label=""
        size="small"
        className="action-btn"
      />
      <EditButton
        record={record}
        label=""
        size="small"
        className="action-btn"
      />
      <DeleteButton
        record={record}
        label=""
        size="small"
        className="action-btn"
      />
    </div>
  );
};

export default ActionsField;
