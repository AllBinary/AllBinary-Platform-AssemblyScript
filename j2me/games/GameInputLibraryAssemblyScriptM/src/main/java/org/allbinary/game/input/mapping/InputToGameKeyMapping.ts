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
// package org.allbinary.game.input.mapping
// import javax.microedition.lcdui.Canvas
// import org.allbinary.game.input.GameKey
// import org.allbinary.game.input.GameKeyFactory
// import org.allbinary.game.input.Input
// import org.allbinary.game.input.InputFactory
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonLabels
// import org.allbinary.string.CommonSeps
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class InputToGameKeyMapping extends InputMapping {

    jclassName(): string {
        return "org.allbinary.game.input.mapping.InputToGameKeyMapping";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (InputToGameKeyMapping.jclinitDone) return;
        const jsaved = JThrowable.take(); InputToGameKeyMapping.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        InputToGameKeyMapping.jclinitDone = true;
        InputToGameKeyMapping.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        InputToGameKeyMapping.jclinit();
        return InputToGameKeyMapping.jv_instance;
    }
    static set instance(value: Object | null) {
        InputToGameKeyMapping.jclinit();
        InputToGameKeyMapping.jv_instance = value;
    }
    static jclinit_instance(): void {
        InputToGameKeyMapping.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    gameKeyFactory: GameKeyFactory | null = null;
    mappedGameKeys: StaticArray<GameKey | null> | null = null;
    platformToGameKeyMapping: StaticArray<GameKey | null> | null = null;
    negativePlatformToGameKeyMapping: StaticArray<GameKey | null> | null = null;

    jfields_InputToGameKeyMapping(): void {
    this.gameKeyFactory = GameKeyFactory.getInstance();
    this.mappedGameKeys = StaticArray.fromArray<GameKey | null>([this.gameKeyFactory!.UP, this.gameKeyFactory!.DOWN, this.gameKeyFactory!.LEFT, this.gameKeyFactory!.RIGHT]);
    this.platformToGameKeyMapping = new StaticArray<GameKey | null>(jnp<InputFactory | null>(InputFactory.getInstance()).MAX);
    this.negativePlatformToGameKeyMapping = new StaticArray<GameKey | null>(0);
    }
    

    static getNullInstance(): InputToGameKeyMapping | null {
        if (JThrowable.pending !== null) return null;
        if (InputToGameKeyMapping.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new InputToGameKeyMapping().jinit_InputToGameKeyMapping_0(); if (JThrowable.pending !== null) return null; InputToGameKeyMapping.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<InputToGameKeyMapping | null>(InputToGameKeyMapping.instance);
    }
    

    jinit_InputToGameKeyMapping_0(): InputToGameKeyMapping {
        if (JThrowable.pending !== null) return this;
        super.jinit_InputMapping_0();
        this.jfields_InputToGameKeyMapping();
        this.logUtil!.putF(this.commonStrings!.START, this, this.commonStrings!.CONSTRUCTOR); if (JThrowable.pending !== null) return this;
        this.clear(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = this.platformToGameKeyMapping!.length - 1; index >= 0; index--) {
            JArrays.put(this.platformToGameKeyMapping, index, this.gameKeyFactory!.NONE); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeAll(): void {
        if (JThrowable.pending !== null) return;
        super.removeAll(); if (JThrowable.pending !== null) return;
        this.clear(); if (JThrowable.pending !== null) return;
    }
    

    addMapping(inputToGameKeyMapping: InputToGameKeyMapping | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = inputToGameKeyMapping!.getMaxMappable() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let input: Input | null = inputToGameKeyMapping!.getInstance1(index); if (JThrowable.pending !== null) return;
            if (input != this.gameKeyFactory!.NONE) {
                this.addAll(input, inputToGameKeyMapping!.getMappedInput(input)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    addAll(input: Input | null, list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let mappedToInput: Input | null = changetype<Input | null>(JArrays.get(list!.objectArray, index)); if (JThrowable.pending !== null) return;
            this.add(input, mappedToInput); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    add(input: Input | null, mappedToInput: Input | null): void {
        if (JThrowable.pending !== null) return;
        super.add(input, mappedToInput); if (JThrowable.pending !== null) return;
        this.set(input, mappedToInput); if (JThrowable.pending !== null) return;
    }
    

    remove(input: Input | null, mappedToInput: Input | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).START_LABEL)).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(input))).append(" == ")).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(mappedToInput))), this, "InputToGameKeyMapping::remove"); if (JThrowable.pending !== null) return;
        super.remove(input, mappedToInput); if (JThrowable.pending !== null) return;
        this.set(input, this.gameKeyFactory!.NONE); if (JThrowable.pending !== null) return;
    }
    

    set(input: Input | null, mappedToInput: Input | null): void {
        if (JThrowable.pending !== null) return;
        let id: i32 = mappedToInput!.getId(); if (JThrowable.pending !== null) return;
        if (id >= 0 && id < this.platformToGameKeyMapping!.length) {
            JArrays.put(this.platformToGameKeyMapping, id, changetype<GameKey | null>(input)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getMaxMappable(): i32 {
        return this.platformToGameKeyMapping!.length;
    }
    

    getReverseInstance(id: i32): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let inputFactory: InputFactory | null = InputFactory.getInstance(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < this.platformToGameKeyMapping!.length; index++) {
            if (jnp(JArrays.get(this.platformToGameKeyMapping, index)).getId() == id) { if (JThrowable.pending !== null) return null;
                let input: Input | null = inputFactory!.getInstanceById(index); if (JThrowable.pending !== null) return null;
                if (input != null) {
                    list!.add(input); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return list;
    }
    

    initGameKey(canvas: Canvas | null, gameKey: GameKey | null): void {
        if (JThrowable.pending !== null) return;
        let key: i32 = canvas!.getKeyCode(gameKey!.getId()); if (JThrowable.pending !== null) return;
        if (key < 0 && -key < this.negativePlatformToGameKeyMapping!.length) {
            JArrays.put(this.negativePlatformToGameKeyMapping, -key, gameKey); if (JThrowable.pending !== null) return;
        } else if (key > 0) {
            if (JArrays.get(this.platformToGameKeyMapping, key) == this.gameKeyFactory!.NONE) { if (JThrowable.pending !== null) return;
                JArrays.put(this.platformToGameKeyMapping, key, gameKey); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else {
            PreLogUtil.putOE(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(JObject.jtoString(gameKey))).append(jnp<CommonSeps | null>(CommonSeps.getInstance()).COLON_SEP)).appendint(key)), this, this.commonStrings!.INIT, new JException().jinit_JException_0()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getSmallestCanvasGameKeyCode(canvas: Canvas | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let nextKey: i32 = 0;
        let smallestKey: i32 = 0;
        for (let index: i32 = this.mappedGameKeys!.length; --index >= 0; ) {
            { const jt = canvas!.getKeyCode(jnp(JArrays.get(this.mappedGameKeys, index)).getId()); if (JThrowable.pending !== null) return 0; nextKey = jt; }; if (JThrowable.pending !== null) return 0;
            if (nextKey < smallestKey) {
                smallestKey = nextKey;
            }
        } if (JThrowable.pending !== null) return 0;
        return smallestKey;
    }
    

    init(canvas: Canvas | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let negativePlatformToGameKeyMapping: StaticArray<GameKey | null> | null = new StaticArray<GameKey | null>(0);
            let smallestKey: i32 = this.getSmallestCanvasGameKeyCode(canvas); if (JThrowable.pending !== null) break;
            if (smallestKey < 0) {
                smallestKey--;
                if (smallestKey < -256) {
                    smallestKey = -256;
                }
                negativePlatformToGameKeyMapping = new StaticArray<GameKey | null>(-smallestKey);
                for (let index: i32 = JArrays.len(negativePlatformToGameKeyMapping); (--index >= 0) && JThrowable.pending === null; ) {
                    JArrays.putn(negativePlatformToGameKeyMapping, index, jnn(this.gameKeyFactory).NONE); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                this.negativePlatformToGameKeyMapping = negativePlatformToGameKeyMapping;
            } if (JThrowable.pending !== null) break;
            for (let index: i32 = JArrays.len(this.mappedGameKeys); (--index >= 0) && JThrowable.pending === null; ) {
                this.initGameKey(canvas, JArrays.getn(this.mappedGameKeys, index)); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let t: JThrowable | null = changetype<JThrowable | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.INIT, t); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getInstanceForCanvas(canvas: Canvas | null, id: i32): GameKey | null {
        if (JThrowable.pending !== null) return null;
        if (id >= 0 && id < this.platformToGameKeyMapping!.length) {
            return JArrays.get(this.platformToGameKeyMapping, id);
        } else if (id < 0 && -id < this.negativePlatformToGameKeyMapping!.length) {
            return JArrays.get(this.negativePlatformToGameKeyMapping, -id);
        } else {
            return this.gameKeyFactory!.NONE;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getInstance1(id: i32): GameKey | null {
        if (JThrowable.pending !== null) return null;
        if (id >= 0 && id < this.platformToGameKeyMapping!.length) {
            return JArrays.get(this.platformToGameKeyMapping, id);
        } else if (id < 0 && -id < this.negativePlatformToGameKeyMapping!.length) {
            return JArrays.get(this.negativePlatformToGameKeyMapping, -id);
        } else {
            return this.gameKeyFactory!.NONE;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

