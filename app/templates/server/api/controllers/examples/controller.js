import ExamplesService from '../../services/examples.service.js';

export class Controller {
  async all(req, res) {
    res.json(await ExamplesService.all());
  }

  async byId(req, res) {
    const example = await ExamplesService.byId(req.params.id);
    if (!example) return res.status(404).end();
    res.json(example);
  }

  async create(req, res) {
    const example = await ExamplesService.create(req.body.name);
    res.status(201).location(`<%= apiRoot %>/examples/${example.id}`).json(example);
  }
}
export default new Controller();
