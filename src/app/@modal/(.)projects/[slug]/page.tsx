import { projectById } from "@/content/handsOn";
import DetailModalBody from "@/components/DetailModalBody";
import Modal from "@/components/Modal";
import ProjectContent from "@/components/projects/ProjectContent";

export default function InterceptedProjects({ params }: { params: { slug: string } }) {
	const p = projectById(params.slug);
	if (!p) return <DetailModalBody group="projects" slug={params.slug} />;
	return (
		// Keyed so that moving between projects inside the pop-up starts at the top.
		<Modal key={p.id} label={p.title} wide>
			<ProjectContent p={p} inModal />
		</Modal>
	);
}
