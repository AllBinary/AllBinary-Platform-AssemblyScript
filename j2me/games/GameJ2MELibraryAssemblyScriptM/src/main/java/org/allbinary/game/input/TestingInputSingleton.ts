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
// import javax.microedition.lcdui.Canvas
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.game.layer.AllBinaryGameLayer
// import org.allbinary.graphics.RectangleFactory
// import org.allbinary.graphics.paint.NullPaintable
// import org.allbinary.graphics.paint.PaintableInterface
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.view.ViewPosition

@global export class TestingInputSingleton extends AllBinaryGameLayer implements GameInputInterface {

    jclassName(): string {
        return "org.allbinary.game.input.TestingInputSingleton";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TestingInputSingleton.jclinitDone) return;
        const jsaved = JThrowable.take(); TestingInputSingleton.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TestingInputSingleton.jclinitDone = true;
        TestingInputSingleton.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TestingInputSingleton | null = null;
    static get instance(): TestingInputSingleton | null {
        TestingInputSingleton.jclinit();
        return TestingInputSingleton.jv_instance;
    }
    static set instance(value: TestingInputSingleton | null) {
        TestingInputSingleton.jclinit();
        TestingInputSingleton.jv_instance = value;
    }
    static jclinit_instance(): void {
        TestingInputSingleton.jv_instance = new TestingInputSingleton().jinit_TestingInputSingleton_0();
    }
    inputProcessorArray: StaticArray<GameInputProcessor | null> | null = null;
    testInputPaintable: PaintableInterface | null = null;

    jfields_TestingInputSingleton(): void {
    this.inputProcessorArray = new StaticArray<GameInputProcessor | null>(jnp<InputFactory | null>(InputFactory.getInstance()).MAX);
    this.testInputPaintable = NullPaintable.getInstance();
    }
    

    static getInstance(): TestingInputSingleton | null {
        return TestingInputSingleton.instance;
    }
    

    jinit_TestingInputSingleton_0(): TestingInputSingleton {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryGameLayer_3(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, RectangleFactory.SINGLETON, ViewPosition.getInstanceD());
        this.jfields_TestingInputSingleton(); if (JThrowable.pending !== null) return this;
        GameInputProcessorUtil.init(this.inputProcessorArray); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    initInputProcessors(): void {
    }
    

    initInputProcessorsForTestInput(aTestInputInterface: TestInputInterface | null): void {
        if (JThrowable.pending !== null) return;
        let testInputInterface: TestInputInterface | null = aTestInputInterface;
        this.testInputPaintable = testInputInterface;
        JArrays.put(this.inputProcessorArray, Canvas.UP, new TestingInputSingleton_Anon_initInputProcessorsForTestInput_1().jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_1_1(testInputInterface)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.DOWN, new TestingInputSingleton_Anon_initInputProcessorsForTestInput_2().jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_2_1(testInputInterface)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.LEFT, new TestingInputSingleton_Anon_initInputProcessorsForTestInput_3().jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_3_1(testInputInterface)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.RIGHT, new TestingInputSingleton_Anon_initInputProcessorsForTestInput_4().jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_4_1(testInputInterface)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.KEY_NUM7, new TestingInputSingleton_Anon_initInputProcessorsForTestInput_5().jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_5_1(testInputInterface)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.KEY_NUM9, new TestingInputSingleton_Anon_initInputProcessorsForTestInput_6().jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_6_1(testInputInterface)); if (JThrowable.pending !== null) return;
        GameInputProcessorUtil.init(this.inputProcessorArray); if (JThrowable.pending !== null) return;
    }
    

    processInputList(allbinaryLayerManager: AllBinaryLayerManager | null, list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let key: i32 = 0;
        let gameKeyEvent: GameKeyEvent | null = null;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < size; index++) {
            gameKeyEvent = (changetype<GameKeyEvent | null>(JArrays.get(list!.objectArray, index))); if (JThrowable.pending !== null) return;
            { const jt = gameKeyEvent!.getKey(); if (JThrowable.pending !== null) return; key = jt; }; if (JThrowable.pending !== null) return;
            jnp(JArrays.get(this.inputProcessorArray, key)).processEvent(allbinaryLayerManager, GameKeyEvent.NONE); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processInput(allbinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        this.processInputList(allbinaryLayerManager, this.getGameKeyEventList()); if (JThrowable.pending !== null) return;
        jnp(this.getGameKeyEventList()).clear(); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.testInputPaintable!.paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    implmentsGameInputInterface(): bool {
        return true;
    }
}

@global export class TestingInputSingleton_Anon_initInputProcessorsForTestInput_1 extends GameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.TestingInputSingleton_Anon_initInputProcessorsForTestInput_1";
    }
    testInputInterface: TestInputInterface | null = null;

    jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_1(): void {
        
    }
        

        jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_1_1(testInputInterface: TestInputInterface | null): TestingInputSingleton_Anon_initInputProcessorsForTestInput_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_GameInputProcessor_0();
            this.jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_1();
            this.testInputInterface = testInputInterface;
            return this;
        }
        

        processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
            if (JThrowable.pending !== null) return;
            this.testInputInterface!.up(); if (JThrowable.pending !== null) return;
        }
}

@global export class TestingInputSingleton_Anon_initInputProcessorsForTestInput_2 extends GameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.TestingInputSingleton_Anon_initInputProcessorsForTestInput_2";
    }
    testInputInterface: TestInputInterface | null = null;

    jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_2(): void {
        
    }
        

        jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_2_1(testInputInterface: TestInputInterface | null): TestingInputSingleton_Anon_initInputProcessorsForTestInput_2 {
            if (JThrowable.pending !== null) return this;
            super.jinit_GameInputProcessor_0();
            this.jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_2();
            this.testInputInterface = testInputInterface;
            return this;
        }
        

        processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
            if (JThrowable.pending !== null) return;
            this.testInputInterface!.down(); if (JThrowable.pending !== null) return;
        }
}

@global export class TestingInputSingleton_Anon_initInputProcessorsForTestInput_3 extends GameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.TestingInputSingleton_Anon_initInputProcessorsForTestInput_3";
    }
    testInputInterface: TestInputInterface | null = null;

    jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_3(): void {
        
    }
        

        jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_3_1(testInputInterface: TestInputInterface | null): TestingInputSingleton_Anon_initInputProcessorsForTestInput_3 {
            if (JThrowable.pending !== null) return this;
            super.jinit_GameInputProcessor_0();
            this.jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_3();
            this.testInputInterface = testInputInterface;
            return this;
        }
        

        processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
            if (JThrowable.pending !== null) return;
            this.testInputInterface!.left(); if (JThrowable.pending !== null) return;
        }
}

@global export class TestingInputSingleton_Anon_initInputProcessorsForTestInput_4 extends GameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.TestingInputSingleton_Anon_initInputProcessorsForTestInput_4";
    }
    testInputInterface: TestInputInterface | null = null;

    jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_4(): void {
        
    }
        

        jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_4_1(testInputInterface: TestInputInterface | null): TestingInputSingleton_Anon_initInputProcessorsForTestInput_4 {
            if (JThrowable.pending !== null) return this;
            super.jinit_GameInputProcessor_0();
            this.jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_4();
            this.testInputInterface = testInputInterface;
            return this;
        }
        

        processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
            if (JThrowable.pending !== null) return;
            this.testInputInterface!.right(); if (JThrowable.pending !== null) return;
        }
}

@global export class TestingInputSingleton_Anon_initInputProcessorsForTestInput_5 extends GameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.TestingInputSingleton_Anon_initInputProcessorsForTestInput_5";
    }
    testInputInterface: TestInputInterface | null = null;

    jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_5(): void {
        
    }
        

        jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_5_1(testInputInterface: TestInputInterface | null): TestingInputSingleton_Anon_initInputProcessorsForTestInput_5 {
            if (JThrowable.pending !== null) return this;
            super.jinit_GameInputProcessor_0();
            this.jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_5();
            this.testInputInterface = testInputInterface;
            return this;
        }
        

        processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
            if (JThrowable.pending !== null) return;
            this.testInputInterface!.strafeLeft(); if (JThrowable.pending !== null) return;
        }
}

@global export class TestingInputSingleton_Anon_initInputProcessorsForTestInput_6 extends GameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.TestingInputSingleton_Anon_initInputProcessorsForTestInput_6";
    }
    testInputInterface: TestInputInterface | null = null;

    jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_6(): void {
        
    }
        

        jinit_TestingInputSingleton_Anon_initInputProcessorsForTestInput_6_1(testInputInterface: TestInputInterface | null): TestingInputSingleton_Anon_initInputProcessorsForTestInput_6 {
            if (JThrowable.pending !== null) return this;
            super.jinit_GameInputProcessor_0();
            this.jfields_TestingInputSingleton_Anon_initInputProcessorsForTestInput_6();
            this.testInputInterface = testInputInterface;
            return this;
        }
        

        processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
            if (JThrowable.pending !== null) return;
            this.testInputInterface!.strafeRight(); if (JThrowable.pending !== null) return;
        }
}

