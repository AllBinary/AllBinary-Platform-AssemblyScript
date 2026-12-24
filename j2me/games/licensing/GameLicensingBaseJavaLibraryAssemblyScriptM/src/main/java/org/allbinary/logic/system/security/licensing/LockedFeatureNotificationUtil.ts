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
// package org.allbinary.logic.system.security.licensing
// import org.allbinary.game.layer.hud.event.GameNotificationEvent
// import org.allbinary.game.layer.hud.event.GameNotificationEventHandler
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.media.audio.ErrorSound
// import org.allbinary.media.audio.PrimaryPlayerQueueFactory

@global export class LockedFeatureNotificationUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.LockedFeatureNotificationUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LockedFeatureNotificationUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); LockedFeatureNotificationUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LockedFeatureNotificationUtil.jclinitDone = true;
        LockedFeatureNotificationUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LockedFeatureNotificationUtil | null = null;
    static get instance(): LockedFeatureNotificationUtil | null {
        LockedFeatureNotificationUtil.jclinit();
        return LockedFeatureNotificationUtil.jv_instance;
    }
    static set instance(value: LockedFeatureNotificationUtil | null) {
        LockedFeatureNotificationUtil.jclinit();
        LockedFeatureNotificationUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        LockedFeatureNotificationUtil.jv_instance = new LockedFeatureNotificationUtil().jinit_LockedFeatureNotificationUtil_0();
    }
    gameNotificationEvent: GameNotificationEvent | null = null;

    jfields_LockedFeatureNotificationUtil(): void {
    this.gameNotificationEvent = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<LicenseStrings | null>(LicenseStrings.getInstance()).LOCKED, jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(3), jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).RED, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE);
    }

    jinit_LockedFeatureNotificationUtil_0(): LockedFeatureNotificationUtil {
        super.jinit_JObject_0();
        this.jfields_LockedFeatureNotificationUtil();
        return this;
    }
    

    static getInstance(): LockedFeatureNotificationUtil | null {
        return LockedFeatureNotificationUtil.instance;
    }
    

    fire(): void {
        if (JThrowable.pending !== null) return;
        jnp<PlayerQueue | null>(PrimaryPlayerQueueFactory.getInstance()).add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
        jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.gameNotificationEvent); if (JThrowable.pending !== null) return;
    }
    

    fireWithColor(basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        jnp<PlayerQueue | null>(PrimaryPlayerQueueFactory.getInstance()).add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
        this.gameNotificationEvent!.setBasicColorP(basicColor); if (JThrowable.pending !== null) return;
        jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.gameNotificationEvent); if (JThrowable.pending !== null) return;
    }
}

