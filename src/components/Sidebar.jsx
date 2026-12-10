import React from 'react';
import { Activity, BriefcaseBusiness, Building2, ClipboardList, FileClock, FileSearch, HardDrive, LayoutDashboard, ListChecks, ShieldAlert, ShieldCheck, Users, UserRound, X, Home, Bell, LogOut } from 'lucide-react';

const adminGroups = [
  ['Overview', [['Dashboard', LayoutDashboard], ['New Complaints', ShieldAlert], ['Case Management', ClipboardList]]],
  ['People', [['Clients', Users], ['Security Analysts', UserRound]]],
  ['Investigation Operations', [['Incident Assignments', ClipboardList], ['Investigations', BriefcaseBusiness], ['Response Actions', ListChecks]]],
  ['Administration', [['Departments', Building2], ['Devices', HardDrive], ['Incident Types', FileSearch], ['Severity Levels', Activity], ['Audit Logs', FileClock]]],
];
const analystGroups = [
  ['Overview', [['Dashboard', LayoutDashboard], ['New Complaints', ShieldAlert], ['Case Management', ClipboardList]]],
  ['People', [['Clients', Users], ['Security Analysts', UserRound]]],
  ['Investigation Operations', [['Incident Assignments', ClipboardList], ['Investigations', BriefcaseBusiness], ['Response Actions', ListChecks]]],
];

export default function Sidebar({ page, onNavigate, open, onClose, role = 'administrator', onClientPortal, onLogout, onAlert }) {
  const groups = role === 'analyst' ? analystGroups : adminGroups;
  return <><div className={`scrim ${open ? 'visible' : ''}`} onClick={onClose}/><aside className={`sidebar ${open ? 'mobile-open' : ''}`}>
    <div className="brand"><div className="brand-mark"><ShieldCheck size={23}/></div><div><b>CYBERSHIELD</b><span>{role === 'analyst' ? 'INVESTIGATOR PORTAL' : 'ADMIN PORTAL'}</span></div><button className="icon-button close-nav" aria-label="Close navigation" onClick={onClose}><X size={19}/></button></div>
    <div className="nav-caption">STAFF WORKSPACE</div><nav aria-label="Staff navigation">{groups.map(([group, items]) => <div className="nav-group" key={group}><div className="nav-group-title">{group}</div>{items.map(([label, Icon]) => <button key={label} className={`nav-item ${page === label || (label === 'Case Management' && page === 'Incidents') ? 'active' : ''}`} onClick={() => { onNavigate(label); onClose?.(); }}><Icon size={17}/><span>{label}</span></button>)}</div>)}</nav>
    <div className="sidebar-account"><span className="sidebar-avatar">{role === 'analyst' ? 'SA' : 'AD'}</span><span><b>{role === 'analyst' ? 'Security Analyst' : 'Administrator'}</b><small>Signed in</small></span></div>
    <div className="sidebar-utility"><button onClick={onAlert}><Bell size={17}/> Alerts</button><button onClick={onLogout}><LogOut size={17}/> Sign out</button></div>
    <div className="sidebar-foot"><button className="sidebar-client-link" onClick={onClientPortal}><Home size={15}/> Client portal</button></div>
  </aside></>;
}
