type ProjectStatus = "NOT STARTED" | "ACTIVE" | "COMPLETED" | "ON HOLD"
type ContainerStatus = "NOT OPENED" | "IN USE" | "EMPTY" | "EXPIRED" | "QUARANTINE"

export function getProjectStatus(project : {
    startDate: Date | null, 
    endDate: Date | null
}): ProjectStatus {
    
    const now = new Date();

    if (project.endDate && project.endDate <= now) {
        return "COMPLETED";
    } else if (!project.startDate || (project.startDate && project.startDate > now)) {
        return "NOT STARTED";
    } else {
        return "ACTIVE";
    }
}

export function getContainerStatus(container: {
    expiryDate: Date | null, 
    openingDate: Date | null,
    currentAmount: number,
}): ContainerStatus {

    const now = new Date();

    if (container.expiryDate && container.expiryDate < now) {
        return "EXPIRED";
    } else if (container.currentAmount == 0) {
        return "EMPTY";
    } else if (container.openingDate) {
        return "IN USE";
    } else {
        return "NOT OPENED";
    }
}