import type { Application } from '../types';
import { text } from '../resource/text';

interface ApplicationsPanelProps {
  applications: Application[];
}

export const ApplicationsPanel = ({ applications }: ApplicationsPanelProps) => {
  if (applications.length === 0) {
    return <p className="empty-state">{text.applications.empty}</p>;
  }

  return (
    <div className="applications-table" role="table" aria-label={text.applications.tableLabel}>
      <div role="row" className="applications-table__header">
        <span role="columnheader">{text.applications.student}</span>
        <span role="columnheader">{text.applications.phone}</span>
        <span role="columnheader">{text.applications.course}</span>
      </div>
      {applications.map((application) => (
        <div role="row" className="applications-table__row" key={application.id}>
          <span role="cell">
            {application.name} {application.surname}
          </span>
          <span role="cell">{application.phone}</span>
          <span role="cell">{application.course.name}</span>
        </div>
      ))}
    </div>
  );
};
