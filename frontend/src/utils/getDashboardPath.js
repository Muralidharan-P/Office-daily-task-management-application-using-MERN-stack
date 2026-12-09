import { ROLES } from "../constants/roles";

const getDashboardPath = (role) => {
  switch (role) {
    case ROLES.SUPER_ADMIN:
      return "/super-admin/dashboard";

    case ROLES.TEAM_ADMIN:
      return "/team-admin/dashboard";

    case ROLES.MEMBER:
      return "/member/dashboard";

    default:
      return null;
  }
};

export default getDashboardPath;