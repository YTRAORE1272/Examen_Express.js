export function authMock(requireRoles = null) {
  return (req, res, next) => {
    const role = req.headers["x-user-role"];

    if (!role) {
      return res.status(401).json({
        error: "Non authentifié. Veuillez fournir le header x-user-role."
      });
    }

    req.user = {
      role: role
    };

    if (requireRoles !== null) {
      const rolesAllowed = Array.isArray(requireRoles) ? requireRoles : [requireRoles];
      if (!rolesAllowed.includes(role)) {
        return res.status(403).json({
          error: `Accès interdit. Rôles autorisés : ${rolesAllowed.join(", ")}`
        });
      }
    }

    next();
  };
}
