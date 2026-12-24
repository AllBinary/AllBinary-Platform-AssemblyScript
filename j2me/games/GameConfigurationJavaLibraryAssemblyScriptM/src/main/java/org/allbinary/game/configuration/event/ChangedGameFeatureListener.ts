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
// package org.allbinary.game.configuration.event
// import org.allbinary.game.configuration.GameConfiguration

@global export class ChangedGameFeatureListener extends BaseChangedGameFeatureListener {

    jclassName(): string {
        return "org.allbinary.game.configuration.event.ChangedGameFeatureListener";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ChangedGameFeatureListener.jclinitDone) return;
        const jsaved = JThrowable.take(); ChangedGameFeatureListener.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ChangedGameFeatureListener.jclinitDone = true;
        ChangedGameFeatureListener.jclinit_gameFeatureListener(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_gameFeatureListener: ChangedGameFeatureListener | null = null;
    static get gameFeatureListener(): ChangedGameFeatureListener | null {
        ChangedGameFeatureListener.jclinit();
        return ChangedGameFeatureListener.jv_gameFeatureListener;
    }
    static set gameFeatureListener(value: ChangedGameFeatureListener | null) {
        ChangedGameFeatureListener.jclinit();
        ChangedGameFeatureListener.jv_gameFeatureListener = value;
    }
    static jclinit_gameFeatureListener(): void {
        ChangedGameFeatureListener.jv_gameFeatureListener = new ChangedGameFeatureListener().jinit_ChangedGameFeatureListener_0();
    }

    jinit_ChangedGameFeatureListener_0(): ChangedGameFeatureListener {
        super.jinit_BaseChangedGameFeatureListener_0();
        return this;
    }
    

    static getInstance(): ChangedGameFeatureListener | null {
        return ChangedGameFeatureListener.gameFeatureListener;
    }
    

    isChangedGameConfiguration(gameConfiguration: GameConfiguration | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.list!.contains(gameConfiguration);
    }
}

