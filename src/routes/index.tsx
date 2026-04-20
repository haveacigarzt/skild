import { createFileRoute, Link } from "@tanstack/react-router";
import { Terminal } from "lucide-react";
import SkillCard from "#/components/SkillCard";
import { skillRecords } from "#/lib/skillRecords";
export const Route = createFileRoute("/")({ component: App });

function App() {
	return (
		<div id="home">
			<section className="hero">
				<div className="copy">
					<h1>
						The Registry for <br />
						<span className="text-gradient">Agentic Intelligence</span>
					</h1>
					<p>
						A high performance registry for procedural agent skills. Discover,
						publish, and operate reuseable agent capabilities from a
						route-driven workspace.
					</p>
				</div>
				<div className="actions">
					<Link to="/skills" className="btn-primary">
						<Terminal size={18} />
						<span>Browse Registry</span>
					</Link>
					<Link to="/skills/new" className="btn-secondary">
						Publish Skill
					</Link>
				</div>
			</section>
			<section className="latest">
				<div className="space-y-2">
					<h2>
						Recently Created <span className="text-gradient">Skills</span>
					</h2>
					<p>
						{" "}
						Latest skills loaded from Firestore is descending creation order.
					</p>
				</div>
				<div>
					{skillRecords.length > 0 ? (
						<div className="skills-grid">
							{skillRecords.map((skill) => (
								<SkillCard key={skill.id} {...skill} />
							))}
						</div>
					) : (
						<p>No skill have been created yet.</p>
					)}
				</div>
			</section>
		</div>
	);
}
