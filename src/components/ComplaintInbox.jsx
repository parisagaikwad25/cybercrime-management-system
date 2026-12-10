import React, { useMemo, useState } from 'react';
import { ClipboardCheck, FilePlus2, Search, ShieldAlert, UserRound } from 'lucide-react';
import { Badge } from './DataTable.jsx';
import './ComplaintInbox.css';

const statusTone = { Received: 'received', 'Under Investigation': 'investigating', Resolved: 'resolved' };

export default function ComplaintInbox({ complaints, analysts, onAssign, onStatus, onAddAction }) {
  const [query, setQuery] = useState('');
  const [actionDrafts, setActionDrafts] = useState({});
  const [notice, setNotice] = useState('');
  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return complaints.filter((item) => !term || [item.reference, item.name, item.email, item.type, item.description].some((value) => String(value || '').toLowerCase().includes(term)));
  }, [complaints, query]);

  return <section className="complaint-inbox">
    <div className="inbox-heading"><div><div className="eyebrow">PUBLIC REPORTING INBOX</div><h2>Incoming complaints</h2><p>Client reports appear here immediately in this browser session for both staff views.</p></div><span className="inbox-count"><b>{complaints.filter((item) => item.status === 'Received').length}</b> NEW</span></div>
    <div className="inbox-notice"><ShieldAlert size={15}/> Reports are stored only for this browser session, not in the database.</div>
    <div className="inbox-search"><Search size={16}/><input aria-label="Search complaints" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search reference, reporter, or incident type"/></div>
    {notice && <p className="inbox-success" role="status">{notice}</p>}
    {!visible.length ? <div className="inbox-empty"><ClipboardCheck size={27}/><h3>{complaints.length ? 'No matching complaints' : 'No public complaints received yet'}</h3><p>{complaints.length ? 'Try another search term.' : 'Reports submitted through the Client Portal will appear here automatically.'}</p></div> : <div className="inbox-list">{visible.map((complaint) => <article className="incoming-complaint" key={complaint.reference}>
      <div className="incoming-top"><div><small>COMPLAINT REFERENCE</small><h3>{complaint.reference}</h3></div><Badge tone={statusTone[complaint.status] || 'neutral'}>{complaint.status}</Badge></div>
      <div className="incoming-summary"><div><b>{complaint.name}</b><a href={`mailto:${encodeURIComponent(complaint.email)}`}>{complaint.email}</a></div><span>{complaint.type}</span><time>{complaint.date}</time></div>
      <p className="incoming-description">{complaint.description}</p>
      <div className="incoming-meta">{complaint.phone && <span>Phone <b>{complaint.phone}</b></span>}{complaint.loss > 0 && <span>Reported loss <b>{complaint.loss.toLocaleString()}</b></span>}{complaint.evidenceName && <span>Evidence selected <b>{complaint.evidenceName}</b></span>}</div>
      <div className="incoming-controls"><label><UserRound size={14}/> Assign to<select aria-label={`Assign ${complaint.reference}`} value={complaint.assignedAnalyst || ''} onChange={(event) => { if (event.target.value) { onAssign(complaint, Number(event.target.value)); setNotice(`Assigned ${complaint.reference}.`); } }}><option value="">Choose investigator</option>{analysts.map((analyst) => <option key={analyst.analyst_id} value={analyst.analyst_id}>{analyst.analyst_name}</option>)}</select></label>
        <label className="complaint-status-control">Case status<select aria-label={`Set status for ${complaint.reference}`} value={complaint.status} onChange={(event) => { const next=event.target.value;if(next!=='Received'&&!complaint.assignedAnalyst){setNotice('Assign an investigator before starting or resolving this complaint.');return;}onStatus(complaint,next);setNotice(`Status updated for ${complaint.reference}.`);}}><option>Received</option><option>Under Investigation</option><option>Resolved</option></select></label>
      </div>
      {complaint.status === 'Under Investigation' && <form className="incoming-action-form" onSubmit={(event) => { event.preventDefault(); const text = actionDrafts[complaint.reference]?.trim(); if (!text) return; onAddAction(complaint, text); setActionDrafts((old) => ({ ...old, [complaint.reference]: '' })); setNotice(`Response action added to ${complaint.reference}.`); }}><FilePlus2 size={15}/><input aria-label={`Add response action for ${complaint.reference}`} value={actionDrafts[complaint.reference] || ''} onChange={(event) => setActionDrafts((old) => ({ ...old, [complaint.reference]: event.target.value }))} placeholder="Record a response action"/><button className="text-button" type="submit">Add action</button></form>}
    </article>)}</div>}
  </section>;
}
