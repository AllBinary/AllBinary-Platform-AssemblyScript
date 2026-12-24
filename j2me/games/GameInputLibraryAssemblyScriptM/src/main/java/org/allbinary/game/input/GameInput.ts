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
// package org.allbinary.game.input
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.InputFeatureFactory
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList

@global export class GameInput extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.GameInput";
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;
    gameKeyEventList: BasicArrayList | null = null;
    removalGameKeyEventList: BasicArrayList | null = null;
    isRemoveDuplicateKeyPresses: bool = false;

    jfields_GameInput(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    
    
    
    }
    

    jinit_GameInput_2(gameKeyEventList: BasicArrayList | null, removalGameKeyEventList: BasicArrayList | null): GameInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GameInput();
        this.gameKeyEventList = gameKeyEventList;
        this.removalGameKeyEventList = removalGameKeyEventList;
        { const jt = jnp<Features | null>(Features.getInstance()).isFeature(jnp<InputFeatureFactory | null>(InputFeatureFactory.getInstance()).REMOVE_DUPLICATE_KEY_PRESSES); if (JThrowable.pending !== null) return this; this.isRemoveDuplicateKeyPresses = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    add(gameKeyEvent: GameKeyEvent | null): void {
        if (JThrowable.pending !== null) return;
        if (this.isRemoveDuplicateKeyPresses && this.gameKeyEventList!.contains(gameKeyEvent)) { if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
        if (gameKeyEvent != null) {
            this.gameKeyEventList!.add(gameKeyEvent); if (JThrowable.pending !== null) return;
        } else {
            this.logUtil!.putF("Danger Passed Null GameKeyEvent", this, this.commonStrings!.ADD); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    addForRemoval(gameKeyEvent: GameKeyEvent | null): void {
        if (JThrowable.pending !== null) return;
        this.removalGameKeyEventList!.add(gameKeyEvent); if (JThrowable.pending !== null) return;
    }
    

    isForRemoval(gameKeyEvent: GameKeyEvent | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.removalGameKeyEventList!.contains(gameKeyEvent);
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        this.gameKeyEventList!.clear(); if (JThrowable.pending !== null) return;
    }
    

    removeNonAIInputGameKeyEvents(): void {
        if (JThrowable.pending !== null) return;
        let list: BasicArrayList | null = this.gameKeyEventList;
        let gameKeyEvent: GameKeyEvent | null = null;
        for (let index: i32 = list!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            gameKeyEvent = changetype<GameKeyEvent | null>(JArrays.get(list!.objectArray, index)); if (JThrowable.pending !== null) return;
            if (gameKeyEvent!.getSourceId() != 1) { if (JThrowable.pending !== null) return;
                list!.removeAt(index); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        let removeList: BasicArrayList | null = this.removalGameKeyEventList;
        let list: BasicArrayList | null = this.gameKeyEventList;
        let size: i32 = removeList!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < size; index++) {
            let anyType: Object | null = JArrays.get(removeList!.objectArray, index); if (JThrowable.pending !== null) return;
            for (let index2: i32 = list!.size(); (--index2 >= 0) && JThrowable.pending === null; ) {
                if (changetype<Object | null>(JArrays.get(list!.objectArray, index2)) == anyType) { if (JThrowable.pending !== null) return;
                    list!.removeAt(index2); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        removeList!.clear(); if (JThrowable.pending !== null) return;
    }
    

    getRemovalGameKeyEventList(): BasicArrayList | null {
        return this.removalGameKeyEventList;
    }
    

    getGameKeyEventList(): BasicArrayList | null {
        return this.gameKeyEventList;
    }
}

