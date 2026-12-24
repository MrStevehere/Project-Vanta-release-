use discord_rich_presence::{
    activity,
    DiscordIpc,
    DiscordIpcClient,
};

const APPLICATION_ID: &str = "1585422621783232707";
const LOGO_KEY: &str = "vanta_logo_png";

pub fn start() {
    std::thread::spawn(|| {
        let mut client = DiscordIpcClient::new(APPLICATION_ID);

        if let Err(err) = client.connect() {
            tracing::debug!(%err, "Discord Rich Presence unavailable");
            return;
        }

        let presence = activity::Activity::new()
            .details("Project Vanta")
            .state("Running")
            .assets(
                activity::Assets::new()
                    .large_image(LOGO_KEY)
                    .large_text("Vanta"),
            );

        if let Err(err) = client.set_activity(presence) {
            tracing::warn!(%err, "Failed to set Discord activity");
        }

        // Keep the connection alive while Vanta is running.
        loop {
            std::thread::sleep(std::time::Duration::from_secs(60));
        }
    });
}