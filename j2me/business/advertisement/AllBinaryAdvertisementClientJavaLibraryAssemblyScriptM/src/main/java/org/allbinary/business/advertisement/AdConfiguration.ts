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
// package org.allbinary.business.advertisement
// import org.allbinary.direction.Direction
// import org.allbinary.game.state.GameState

@global export class AdConfiguration extends JObject {

    jclassName(): string {
        return "org.allbinary.business.advertisement.AdConfiguration";
    }
    INNERACTIVE: string | null = null;
    LEADBOLT: string | null = null;
    ADMOB: string | null = null;

    jfields_AdConfiguration(): void {
    
    
    
    }
    

    jinit_AdConfiguration_1(advertIdArray: StaticArray<Object | null> | null): AdConfiguration {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AdConfiguration();
        { const jt = changetype<string | null>(JArrays.get(advertIdArray, 0)); if (JThrowable.pending !== null) return this; this.INNERACTIVE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(JArrays.get(advertIdArray, 1)); if (JThrowable.pending !== null) return this; this.ADMOB = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(JArrays.get(advertIdArray, 2)); if (JThrowable.pending !== null) return this; this.LEADBOLT = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getValidAdSpots(): StaticArray<Direction | null> | null {
        return changetype<StaticArray<Direction | null> | null>(new StaticArray<Direction | null>(0));
    }
    

    process(gameState: GameState | null): void {
    }
    

    processDemo(state: i32): void {
    }
    

    setShowAds(): void {
    }
    

    setToggleAds(showAds: bool): void {
    }
    

    isShowAds(): bool {
        return true;
    }
}

