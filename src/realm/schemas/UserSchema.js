export const UserSchema = {
  name: 'User',
  primaryKey: '_id',
  properties: {
    _id: 'string',
    name: 'string',
    email: 'string',
    mobile: 'string',
    designation: 'string',
    password: 'string',
    synced: { type: 'bool', default: false },
  },
};
