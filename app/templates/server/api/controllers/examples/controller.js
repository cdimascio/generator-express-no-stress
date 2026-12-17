<% if (ts) { %>import type { Request, Response } from 'express';
<% } %>import ExamplesService from '../../services/examples.service.js';

export class Controller {
  async all(req<%- type('Request') %>, res<%- type('Response') %>) {
    res.json(await ExamplesService.all());
  }

  async byId(req<%- type('Request<{ id: string }>') %>, res<%- type('Response') %>) {
    const example = await ExamplesService.byId(Number(req.params.id));
    if (!example) return res.status(404).end();
    res.json(example);
  }

  async create(req<%- type('Request<object, unknown, {name: string}>') %>, res<%- type('Response') %>) {
    const example = await ExamplesService.create(req.body.name);
    res.status(201).location(`<%= apiRoot %>/examples/${example.id}`).json(example);
  }
}
export default new Controller();
