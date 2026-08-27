import { finder, patcher } from "@vendetta/metro";

const ServerListModule = finder.findByProps("GuildList", "default");
let unpatches = [];

export default {
  onLoad: () => {
    if (ServerListModule) {
      unpatches.push(
        patcher.after("default", ServerListModule, (_, res) => {
          return null;
        })
      );
    }
  },
  onUnload: () => {
    for (const unpatch of unpatches) unpatch();
  }
};

