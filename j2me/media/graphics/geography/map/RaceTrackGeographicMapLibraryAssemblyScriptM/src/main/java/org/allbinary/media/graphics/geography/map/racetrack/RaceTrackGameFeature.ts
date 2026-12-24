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
// package org.allbinary.media.graphics.geography.map.racetrack
// import org.allbinary.game.configuration.feature.GameFeature

@global export class RaceTrackGameFeature extends GameFeature {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGameFeature";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RaceTrackGameFeature.jclinitDone) return;
        const jsaved = JThrowable.take(); RaceTrackGameFeature.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RaceTrackGameFeature.jclinitDone = true;
        RaceTrackGameFeature.jclinit_MINI_MAP(); if (JThrowable.pending !== null) return;
        RaceTrackGameFeature.jclinit_AUTO_FINISH_AI(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_MINI_MAP: GameFeature | null = null;
    static get MINI_MAP(): GameFeature | null {
        RaceTrackGameFeature.jclinit();
        return RaceTrackGameFeature.jv_MINI_MAP;
    }
    static set MINI_MAP(value: GameFeature | null) {
        RaceTrackGameFeature.jclinit();
        RaceTrackGameFeature.jv_MINI_MAP = value;
    }
    static jclinit_MINI_MAP(): void {
        RaceTrackGameFeature.jv_MINI_MAP = new RaceTrackGameFeature().jinit_RaceTrackGameFeature_1("Mini Map");
    }
    @lazy static jv_AUTO_FINISH_AI: GameFeature | null = null;
    static get AUTO_FINISH_AI(): GameFeature | null {
        RaceTrackGameFeature.jclinit();
        return RaceTrackGameFeature.jv_AUTO_FINISH_AI;
    }
    static set AUTO_FINISH_AI(value: GameFeature | null) {
        RaceTrackGameFeature.jclinit();
        RaceTrackGameFeature.jv_AUTO_FINISH_AI = value;
    }
    static jclinit_AUTO_FINISH_AI(): void {
        RaceTrackGameFeature.jv_AUTO_FINISH_AI = new RaceTrackGameFeature().jinit_RaceTrackGameFeature_1("Auto Finish AI");
    }
    

    jinit_RaceTrackGameFeature_1(name: string | null): RaceTrackGameFeature {
        if (JThrowable.pending !== null) return this;
        super.jinit_GameFeature_1(name);
        return this;
    }
}

