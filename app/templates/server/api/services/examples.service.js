import l from '../../common/logger.js';
import db from './examples.db.service.js';

class ExamplesService {
  all() {
    l.info(`${this.constructor.name}.all()`);
    return db.all();
  }

  byId(id<%- type('number') %>) {
    l.info(`${this.constructor.name}.byId(${id})`);
    return db.byId(id);
  }

  create(name<%- type('string') %>) {
    return db.insert(name);
  }
}

export default new ExamplesService();
