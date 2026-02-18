"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    async check(ctx) {
        ctx.send({
            status: 'ok',
            timestamp: new Date().toISOString(),
        });
    },
};
