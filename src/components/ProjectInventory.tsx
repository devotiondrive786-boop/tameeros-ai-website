import React, { useState } from "react";
import { RealEstateProject } from "../types";
import { 
  Plus, 
  MapPin, 
  Building, 
  Calendar, 
  Layers, 
  X, 
  Grid,
  TrendingUp,
  Map,
  Sparkles
} from "lucide-react";

interface ProjectInventoryProps {
  projects: RealEstateProject[];
  onCreateProject: (project: Omit<RealEstateProject, "id">) => void;
}

export default function ProjectInventory({
  projects,
  onCreateProject
}: ProjectInventoryProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"All" | "Commercial" | "Residential">("All");

  // Form states
  const [name, setName] = useState("");
  const [developerName, setDeveloperName] = useState("");
  const [location, setLocation] = useState("");
  const [city, setCity] = useState("Lahore");
  const [status, setStatus] = useState<RealEstateProject["status"]>("Launched");
  const [totalArea, setTotalArea] = useState("");
  const [launchDate, setLaunchDate] = useState("");
  const [projectType, setProjectType] = useState<"Commercial" | "Residential">("Commercial");

  // Commercial specs
  const [buildingName, setBuildingName] = useState("");
  const [totalFloors, setTotalFloors] = useState("");
  const [totalShops, setTotalShops] = useState("");
  const [totalOffices, setTotalOffices] = useState("");
  const [totalApartments, setTotalApartments] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !developerName || !location || !totalArea || !launchDate) return;

    const newProject: Omit<RealEstateProject, "id"> = {
      name,
      developerName,
      location,
      city,
      status,
      totalArea,
      launchDate,
      projectType,
      ...(projectType === "Commercial" ? {
        buildingName: buildingName || `${name} Tower`,
        totalFloors: parseInt(totalFloors) || 0,
        totalShops: parseInt(totalShops) || 0,
        totalOffices: parseInt(totalOffices) || 0,
        totalApartments: parseInt(totalApartments) || 0
      } : {})
    };

    onCreateProject(newProject);
    setShowCreateModal(false);

    // Reset Form
    setName("");
    setDeveloperName("");
    setLocation("");
    setTotalArea("");
    setLaunchDate("");
    setBuildingName("");
    setTotalFloors("");
    setTotalShops("");
    setTotalOffices("");
    setTotalApartments("");
  };

  const filteredProjects = projects.filter(p => {
    if (activeTab === "All") return true;
    return p.projectType === activeTab;
  });

  return (
    <div className="space-y-6">
      
      {/* HEADER ACTION ROAD */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">Project Portfolio Portal</h2>
          <p className="text-xs text-slate-400">Launch premium commercial building ventures or secure residential town plot maps.</p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer flex items-center gap-1.5 transition-all"
        >
          <Plus className="w-4 h-4" /> Launch Mega Project
        </button>
      </div>

      {/* COMPACT FILTER BUTTONS */}
      <div className="flex gap-2 border-b border-slate-900 pb-3">
        {(["All", "Commercial", "Residential"] as const).map(type => (
          <button
            key={type}
            onClick={() => setActiveTab(type)}
            className={`px-4 py-1.5 text-xs font-bold rounded-xl cursor-pointer transition-all ${
              activeTab === type ? "bg-slate-900 text-emerald-400 border border-emerald-500/20" : "text-slate-400 hover:text-white"
            }`}
          >
            {type} Sector Projects
          </button>
        ))}
      </div>

      {/* PORTFOLIO GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <div key={project.id} className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all shadow-md relative overflow-hidden group">
            
            <div className="space-y-4">
              
              {/* STATUS INDICATOR */}
              <div className="flex justify-between items-center">
                <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                  project.projectType === "Commercial" ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" : "bg-teal-500/10 text-teal-400 border-teal-500/20"
                }`}>
                  {project.projectType}
                </span>

                <span className="text-[10px] bg-slate-900 text-slate-400 border border-slate-850 px-2.5 py-0.5 rounded-lg font-bold">
                  {project.status}
                </span>
              </div>

              {/* PROJECT TITLE / DEV */}
              <div className="space-y-1">
                <h4 className="text-base font-extrabold text-white group-hover:text-emerald-400 transition-colors uppercase font-mono">{project.name}</h4>
                <p className="text-[11px] text-slate-450 italic">By {project.developerName}</p>
              </div>

              {/* SPECIFICATION METADATA ROWS */}
              <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-850 space-y-2.5 text-xs text-slate-300 font-sans">
                
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                  <span>{project.location}, <strong>{project.city}</strong></span>
                </div>

                <div className="flex items-center gap-2 text-slate-405">
                  <Layers className="w-4 h-4 text-emerald-500" />
                  <span>Layout Area: <strong>{project.totalArea}</strong></span>
                </div>

                <div className="flex items-center gap-2 text-slate-405">
                  <Calendar className="w-4 h-4 text-emerald-500" />
                  <span>Launched: <strong>{project.launchDate}</strong></span>
                </div>

              </div>

              {/* SECTOR SPECIFIC STATS */}
              {project.projectType === "Commercial" && (
                <div className="grid grid-cols-3 gap-2 text-center pt-2">
                  <div className="bg-slate-900 p-2 rounded-xl border border-slate-850">
                    <span className="text-[8px] text-slate-500 block">SHOPS</span>
                    <strong className="text-xs text-white font-mono">{project.totalShops || 0}</strong>
                  </div>
                  <div className="bg-slate-900 p-2 rounded-xl border border-slate-850">
                    <span className="text-[8px] text-slate-500 block font-mono">OFFICES</span>
                    <strong className="text-xs text-white font-mono">{project.totalOffices || 0}</strong>
                  </div>
                  <div className="bg-slate-900 p-2 rounded-xl border border-slate-850 font-mono">
                    <span className="text-[8px] text-slate-500 block">APARTMENTS</span>
                    <strong className="text-xs text-white font-mono">{project.totalApartments || 0}</strong>
                  </div>
                </div>
              )}

              {project.projectType === "Residential" && (
                <div className="bg-slate-900 p-3 rounded-2xl border border-slate-850 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Map className="w-4 h-4 text-indigo-400" /> Standard Sector mapping</span>
                  <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-1.5 py-0.5 rounded">AUTO RATIO GRIDS</span>
                </div>
              )}

            </div>

            <div className="pt-5 border-t border-slate-900 mt-5 flex justify-between items-center">
              <span className="text-[10px] text-slate-500 font-mono uppercase">Reference: {project.id}</span>
              <span className="text-[11px] text-emerald-400 font-black cursor-pointer flex items-center gap-0.5 font-mono hover:underline">
                Explore Inventory <TrendingUp className="w-4 h-4" />
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* CREATE MODAL OVERLAY */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in font-sans">
          <div className="bg-slate-900 text-slate-100 rounded-[32px] border border-slate-800 p-6 max-w-lg w-full relative space-y-4">
            
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1.5 pb-2 border-b border-slate-800">
              <h3 className="text-lg font-black text-white flex items-center gap-1.5 uppercase font-mono">
                <Sparkles className="w-5 h-5 text-emerald-400" /> Launch Corporate Mega Project
              </h3>
              <p className="text-xs text-slate-400">Add detailed regional parameters to establish real estate listing records.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Project Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gulberg Heights Phase 2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Developer Corporate Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dil Nawaz Builders"
                    value={developerName}
                    onChange={(e) => setDeveloperName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Project Sector Type</label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="Commercial">Commercial Building Hub</option>
                    <option value="Residential">Residential Plot Layout</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">City Jurisdiction</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="Lahore">Lahore</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Karachi">Karachi</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Faisalabad">Faisalabad</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Detailed Physical Location Address</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Plot 41, Main Boulevard, Sector G-11"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Total Area Span (e.g. Kanal or Sq.Ft)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 15 Kanal or 50,000 Sq.Ft"
                    value={totalArea}
                    onChange={(e) => setTotalArea(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Project Launch Date</label>
                  <input
                    type="date"
                    required
                    value={launchDate}
                    onChange={(e) => setLaunchDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              {projectType === "Commercial" && (
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-850 space-y-3">
                  <span className="text-[9px] text-teal-400 font-bold block uppercase tracking-wider font-mono">Building Inventory Estimation Matrices</span>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 block">Building Block Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Alpha Tower A"
                        value={buildingName}
                        onChange={(e) => setBuildingName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 block">Total Structure Floors</label>
                      <input
                        type="number"
                        placeholder="e.g. 10"
                        value={totalFloors}
                        onChange={(e) => setTotalFloors(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-400 block">Total Shops</label>
                      <input
                        type="number"
                        placeholder="Ground Shops"
                        value={totalShops}
                        onChange={(e) => setTotalShops(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-400 block">Total Offices</label>
                      <input
                        type="number"
                        placeholder="Mid Offices"
                        value={totalOffices}
                        onChange={(e) => setTotalOffices(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1 font-mono">
                      <label className="text-[8px] text-slate-400 block">Apartments</label>
                      <input
                        type="number"
                        placeholder="Penthouse/Suites"
                        value={totalApartments}
                        onChange={(e) => setTotalApartments(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-440 text-slate-950 font-black py-2.5 rounded-xl cursor-pointer text-xs uppercase"
              >
                Launch Listing Record Into CRM Port
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
