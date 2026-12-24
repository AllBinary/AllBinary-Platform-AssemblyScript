/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.game.ag.layer.hud.basic.notification
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.graphics.hud.BasicHud
// import org.allbinary.game.graphics.hud.BasicHudFactory
// import org.allbinary.game.layer.hud.event.GameNotificationEvent
// import org.allbinary.game.layer.hud.event.GameNotificationListenerInterface
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings

@global export class GameNotificationHud extends BasicHud implements GameNotificationListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.ag.layer.hud.basic.notification.GameNotificationHud";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameNotificationHud.jclinitDone) return;
        const jsaved = JThrowable.take(); GameNotificationHud.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameNotificationHud.jclinitDone = true;
        GameNotificationHud.jclinit_NULL_GAME_NOTIFICATION(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_GAME_NOTIFICATION: GameNotificationHud | null = null;
    static get NULL_GAME_NOTIFICATION(): GameNotificationHud | null {
        GameNotificationHud.jclinit();
        return GameNotificationHud.jv_NULL_GAME_NOTIFICATION;
    }
    static set NULL_GAME_NOTIFICATION(value: GameNotificationHud | null) {
        GameNotificationHud.jclinit();
        GameNotificationHud.jv_NULL_GAME_NOTIFICATION = value;
    }
    static jclinit_NULL_GAME_NOTIFICATION(): void {
        GameNotificationHud.jv_NULL_GAME_NOTIFICATION = new GameNotificationHud().jinit_GameNotificationHud_4(jnp<BasicHudFactory | null>(BasicHudFactory.getInstance()).TOPCENTER, jnp<BasicHudFactory | null>(BasicHudFactory.getInstance()).HORIZONTAL, 0, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).RED);
    }
    METHOD_NAME: string | null = null;
    lastGameNotificationEvent: GameNotificationEvent | null = null;

    jfields_GameNotificationHud(): void {
    this.METHOD_NAME = "onGameNotificationEvent";
    this.lastGameNotificationEvent = GameNotification.NULL_GAME_NOTIFICATION_EVENT;
    }
    

    jinit_GameNotificationHud_4(location: i32, direction: i32, bufferZone: i32, basicColor: BasicColor | null): GameNotificationHud {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicHud_4(location, direction, bufferZone, basicColor);
        this.jfields_GameNotificationHud();
        return this;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onGameNotificationEvent(gameNotificationEvent: GameNotificationEvent | null): void {
        if (JThrowable.pending !== null) return;
        if (this.lastGameNotificationEvent != gameNotificationEvent) {
            this.lastGameNotificationEvent = gameNotificationEvent;
            this.logUtil!.putF(gameNotificationEvent!.getString(), this, this.METHOD_NAME); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.add(gameNotificationEvent!.getString(), gameNotificationEvent!.getSeconds(), gameNotificationEvent!.getBasicColorP(), gameNotificationEvent!.getPermanent()); if (JThrowable.pending !== null) return;
    }
    

    add(string: string | null, seconds: JInteger | null, basicColor: BasicColor | null, permanent: JBoolean | null): void {
    }
    

    processTick(): void {
    }
    

    paint(graphics: Graphics | null): void {
    }
    

    clear(): void {
    }
}

