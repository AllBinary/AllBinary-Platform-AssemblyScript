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
// package org.allbinary.game.configuration

@global export class GameSpeed extends JObject {

    jclassName(): string {
        return "org.allbinary.game.configuration.GameSpeed";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameSpeed.jclinitDone) return;
        const jsaved = JThrowable.take(); GameSpeed.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameSpeed.jclinitDone = true;
        GameSpeed.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameSpeed | null = null;
    static get instance(): GameSpeed | null {
        GameSpeed.jclinit();
        return GameSpeed.jv_instance;
    }
    static set instance(value: GameSpeed | null) {
        GameSpeed.jclinit();
        GameSpeed.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameSpeed.jv_instance = new GameSpeed().jinit_GameSpeed_0();
    }

    jinit_GameSpeed_0(): GameSpeed {
        super.jinit_JObject_0();
        return this;
    }
    

    getSpeed(): i32 {
        if (JThrowable.pending !== null) return 0;
        let speedGameConfiguration: GameConfiguration | null = jnp<GameConfigurationCentral | null>(GameConfigurationCentral.getInstance()).SPEED; if (JThrowable.pending !== null) return 0;
        return (jnp(speedGameConfiguration!.getMaxValue()).intValue() - jnp(speedGameConfiguration!.getValue()).intValue() + 1);
    }
    

    getDelay(): i32 {
        if (JThrowable.pending !== null) return 0;
        let speedGameConfiguration: GameConfiguration | null = jnp<GameConfigurationCentral | null>(GameConfigurationCentral.getInstance()).SPEED; if (JThrowable.pending !== null) return 0;
        return 19 * (jnp(speedGameConfiguration!.getMaxValue()).intValue() - jnp(speedGameConfiguration!.getValue()).intValue());
    }
    

    static getInstance(): GameSpeed | null {
        return GameSpeed.instance;
    }
}

