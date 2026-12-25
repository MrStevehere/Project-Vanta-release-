use discord_rich_presence::{activity, DiscordIpc, DiscordIpcClient};
use tauri::{AppHandle, Manager};

use crate::stats::StatsState;

const APPLICATION_ID: &str = "1585422621783232707";
const LOGO_KEY: &str = "vanta_logo_png";

pub fn start(app: AppHandle) {
    std::thread::spawn(move || {
        let mut client = DiscordIpcClient::new(APPLICATION_ID);

        if let Err(err) = client.connect() {
            tracing::debug!(%err, "Discord Rich Presence unavailable");
            return;
        }

        let mut last_state = String::new();

        loop {
            let state_text = match app.try_state::<StatsState>() {
                Some(stats) => match stats.0.lock() {
                    Ok(tracker) => match tracker.state.live.as_ref() {
                        Some(live) if live.replay => "Watching Replay".to_string(),

                        Some(live) => {
                            let blue_present = live.players.iter().any(|p| p.team == 0);
                            let orange_present = live.players.iter().any(|p| p.team == 1);

                            if !blue_present && !orange_present {
                                "In Rocket League".to_string()
                            } else if blue_present && !orange_present {
                                "Freeplay".to_string()
                            } else if let Some(team) = live.your_team {
                                let (yours, theirs) = if team == 0 {
                                    (live.blue_score, live.orange_score)
                                } else {
                                    (live.orange_score, live.blue_score)
                                };

                                let result = if yours > theirs {
                                    "Winning"
                                } else if yours < theirs {
                                    "Losing"
                                } else {
                                    "Tied"
                                };

                                format!("{result} {yours}-{theirs}")
                            } else {
                                format!(
                                    "Playing Online · {}-{}",
                                    live.blue_score, live.orange_score
                                )
                            }
                        }

                        None => "Ready to play".to_string(),
                    },
                    Err(_) => "Ready to play".to_string(),
                },
                None => "Ready to play".to_string(),
            };

            if state_text != last_state {
                let presence = activity::Activity::new()
                    .details("Rocket League with Vanta")
                    .state(&state_text)
                    .assets(
                        activity::Assets::new()
                            .large_image(LOGO_KEY)
                            .large_text("Vanta"),
                    );

                if let Err(err) = client.set_activity(presence) {
                    tracing::warn!(%err, "Failed to update Discord activity");
                } else {
                    last_state = state_text;
                }
            }

            std::thread::sleep(std::time::Duration::from_secs(3));
        }
    });
}
