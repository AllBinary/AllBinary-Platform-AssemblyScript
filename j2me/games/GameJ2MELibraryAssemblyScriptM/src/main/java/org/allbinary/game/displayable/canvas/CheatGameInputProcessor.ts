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
// package org.allbinary.game.displayable.canvas
// import org.allbinary.game.input.GameKeyFactory
// import org.allbinary.game.input.PlayerGameInput
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.game.input.event.GameKeyEventUtil
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.special.SpecialGameInputFactory
// import org.allbinary.game.layer.special.SpecialGameInputInterface
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class CheatGameInputProcessor extends PlayerGameInput {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.CheatGameInputProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CheatGameInputProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); CheatGameInputProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CheatGameInputProcessor.jclinitDone = true;
        CheatGameInputProcessor.jclinit_inputProcessor(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_inputProcessor: SpecialGameInputInterface | null = null;
    static get inputProcessor(): SpecialGameInputInterface | null {
        CheatGameInputProcessor.jclinit();
        return CheatGameInputProcessor.jv_inputProcessor;
    }
    static set inputProcessor(value: SpecialGameInputInterface | null) {
        CheatGameInputProcessor.jclinit();
        CheatGameInputProcessor.jv_inputProcessor = value;
    }
    static jclinit_inputProcessor(): void {
        CheatGameInputProcessor.jv_inputProcessor = SpecialGameInputFactory.NO_SPECIAL_GAME_INPUT;
    }
    PROCESS_GAME: string | null = null;
    gameCanvas: AllBinaryGameCanvas | null = null;
    gameKeyFactory: GameKeyFactory | null = null;

    jfields_CheatGameInputProcessor(): void {
    this.PROCESS_GAME = "processGame";
    
    this.gameKeyFactory = GameKeyFactory.getInstance();
    }
    

    jinit_CheatGameInputProcessor_1(gameCanvas: AllBinaryGameCanvas | null): CheatGameInputProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_PlayerGameInput_3(new BasicArrayListD().jinit_BasicArrayListD_0(), new BasicArrayListD().jinit_BasicArrayListD_0(), -1);
        this.jfields_CheatGameInputProcessor(); if (JThrowable.pending !== null) return this;
        this.gameCanvas = gameCanvas;
        return this;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        do {
            let gameLayerManager: AllBinaryGameLayerManager | null = jnn(this.gameCanvas).getLayerManager(); if (JThrowable.pending !== null) break;
            let list: BasicArrayList | null = this.getGameKeyEventList(); if (JThrowable.pending !== null) break;
            let size: i32 = jnn(list).size(); if (JThrowable.pending !== null) break;
            for (let index: i32 = 0; index < size; index++) {
                let anyType: Object | null = JArrays.getn(jnn(list).objectArray, index); if (JThrowable.pending !== null) break;
                let key: i32 = GameKeyEventUtil.getKey(anyType); if (JThrowable.pending !== null) break;
                if (key == jnn(jnn(this.gameKeyFactory).LEVEL_DOWN).getId()) { if (JThrowable.pending !== null) break;
                    jnn(CheatGameInputProcessor.inputProcessor).strafeLeft(); if (JThrowable.pending !== null) break;
                    break;
                } else { if (JThrowable.pending !== null) break; if (key == jnn(jnn(this.gameKeyFactory).LEVEL_UP).getId()) { if (JThrowable.pending !== null) break;
                    jnn(CheatGameInputProcessor.inputProcessor).strafeRight(); if (JThrowable.pending !== null) break;
                    break;
                } } if (JThrowable.pending !== null) break;
                if (key == jnn(jnn(this.gameKeyFactory).LEFT).getId()) { if (JThrowable.pending !== null) break;
                    jnn(CheatGameInputProcessor.inputProcessor).left(); if (JThrowable.pending !== null) break;
                    break;
                } else { if (JThrowable.pending !== null) break; if (key == jnn(jnn(this.gameKeyFactory).RIGHT).getId()) { if (JThrowable.pending !== null) break;
                    jnn(CheatGameInputProcessor.inputProcessor).right(); if (JThrowable.pending !== null) break;
                    break;
                } else { if (JThrowable.pending !== null) break; if (key == jnn(jnn(this.gameKeyFactory).UP).getId()) { if (JThrowable.pending !== null) break;
                    jnn(CheatGameInputProcessor.inputProcessor).up(); if (JThrowable.pending !== null) break;
                    break;
                } else { if (JThrowable.pending !== null) break; if (key == jnn(jnn(this.gameKeyFactory).DOWN).getId()) { if (JThrowable.pending !== null) break;
                    jnn(CheatGameInputProcessor.inputProcessor).down(); if (JThrowable.pending !== null) break;
                    break;
                } else { if (JThrowable.pending !== null) break; if (key == jnn(jnn(this.gameKeyFactory).KEY_NUM1).getId()) { if (JThrowable.pending !== null) break;
                    jnn(CheatGameInputProcessor.inputProcessor).special1(gameLayerManager, GameKeyEvent.NONE); if (JThrowable.pending !== null) break;
                    break;
                } else { if (JThrowable.pending !== null) break; if (key == jnn(jnn(this.gameKeyFactory).KEY_NUM3).getId()) { if (JThrowable.pending !== null) break;
                    jnn(CheatGameInputProcessor.inputProcessor).special2(gameLayerManager, GameKeyEvent.NONE); if (JThrowable.pending !== null) break;
                    break;
                } } } } } } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            jnn(list).clear(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.UPDATE, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

