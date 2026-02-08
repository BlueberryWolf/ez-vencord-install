/*
 * Vencord, a Discord client mod
 * Copyright (c) 2024 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Write your component below!

import { Forms } from "@webpack/common";

import { formatTimestamp, HistoryData, retrieveHistoryData } from ".";

export default function Test(history: HistoryData) {
    const { username, displayName, channelName, oldChannelName, guildName, avatarUrl, typeString } = retrieveHistoryData(history);
    const time = history.timestamp;

    return (
        <section>
            <HistoryItem
                user={username}
                displayName={displayName}
                newChannel={channelName}
                oldChannel={oldChannelName}
                guild={guildName}
                time={time}
                avatarUrl={avatarUrl}
                type={typeString}
            />
        </section>
    );
}

function HistoryItem({ user, displayName, newChannel, oldChannel, guild, time, avatarUrl, type }) {
    return (
        <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "16px", marginTop: "8px" }}>
            <img
                src={avatarUrl}
                width="48"
                height="48"
                style={{ borderRadius: "50%", flexShrink: 0 }}
            />
            <section style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ fontWeight: "bold", color: "var(--channels-default)" }}>{displayName}</span>
                    <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{formatTimestamp(time)}</span>
                </div>
                <Forms.FormText style={{ color: "var(--channels-default)" }}>
                    {type === "moved to" ? (
                        <>
                            moved to <b>{newChannel}</b> from {oldChannel ? <b>{oldChannel}</b> : "nowhere"} in server <b>{guild}</b>
                        </>
                    ) : type === "joined" ? (
                        <>
                            joined <b>{newChannel}</b> {oldChannel ? <>from <b>{oldChannel}</b></> : ""}in server <b>{guild}</b>
                        </>
                    ) : (
                        <>
                            left <b>{oldChannel || "the voice channel"}</b> in server <b>{guild}</b>
                        </>
                    )}
                </Forms.FormText>
            </section>
        </div>
    );
}

