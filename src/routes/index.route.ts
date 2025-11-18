import { createRoute } from "@hono/zod-openapi";
import * as HttpstatusCodes from "stoker/http-status-codes";
import { jsonContent } from "stoker/openapi/helpers";
import { createMessageObjectSchema } from "stoker/openapi/schemas";

import { CreateRouter } from "../lib/create-app";

const router = CreateRouter()
  .openapi(createRoute({
    tags: ["Index"],
    method: "get",
    path: "/",
    responses: {
      [HttpstatusCodes.OK]: jsonContent(
        createMessageObjectSchema("Tasks API"),
        "Tasks API Index",
      ),
    },
  }), (c) => {
    return c.json({
      message: "Tasks API",
    }, HttpstatusCodes.OK);
  });
export default router;
