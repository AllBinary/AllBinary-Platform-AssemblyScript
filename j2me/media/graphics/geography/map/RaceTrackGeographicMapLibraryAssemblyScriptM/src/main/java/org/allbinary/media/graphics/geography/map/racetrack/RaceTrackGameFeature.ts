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
    @lazy static jv_MINI_MAP: GameFeature | null = null;
    @lazy static js_MINI_MAP: bool = false;
    static get MINI_MAP(): GameFeature | null {
        if (!RaceTrackGameFeature.js_MINI_MAP) {
            RaceTrackGameFeature.js_MINI_MAP = true;
            RaceTrackGameFeature.jv_MINI_MAP = new RaceTrackGameFeature().jinit_RaceTrackGameFeature_1("Mini Map");
        }
        return RaceTrackGameFeature.jv_MINI_MAP;
    }
    static set MINI_MAP(value: GameFeature | null) {
        RaceTrackGameFeature.js_MINI_MAP = true;
        RaceTrackGameFeature.jv_MINI_MAP = value;
    }
    @lazy static jv_AUTO_FINISH_AI: GameFeature | null = null;
    @lazy static js_AUTO_FINISH_AI: bool = false;
    static get AUTO_FINISH_AI(): GameFeature | null {
        if (!RaceTrackGameFeature.js_AUTO_FINISH_AI) {
            RaceTrackGameFeature.js_AUTO_FINISH_AI = true;
            RaceTrackGameFeature.jv_AUTO_FINISH_AI = new RaceTrackGameFeature().jinit_RaceTrackGameFeature_1("Auto Finish AI");
        }
        return RaceTrackGameFeature.jv_AUTO_FINISH_AI;
    }
    static set AUTO_FINISH_AI(value: GameFeature | null) {
        RaceTrackGameFeature.js_AUTO_FINISH_AI = true;
        RaceTrackGameFeature.jv_AUTO_FINISH_AI = value;
    }
    

    jinit_RaceTrackGameFeature_1(name: string | null): RaceTrackGameFeature {
        super.jinit_GameFeature_1(name);
        return this;
    }
}

