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
// import javax.microedition.lcdui.TextField
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.util.ABHashtable

@global export class GameConfigurationTextInput extends JObject {

    jclassName(): string {
        return "org.allbinary.game.configuration.GameConfigurationTextInput";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameConfigurationTextInput.jclinitDone) return;
        const jsaved = JThrowable.take(); GameConfigurationTextInput.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameConfigurationTextInput.jclinitDone = true;
        GameConfigurationTextInput.jclinit_hashtable(); if (JThrowable.pending !== null) return;
        GameConfigurationTextInput.jclinit_SIMULATOR_IP(); if (JThrowable.pending !== null) return;
        GameConfigurationTextInput.jclinit_SIMULATOR_PORT(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_hashtable: ABHashtable | null = null;
    static get hashtable(): ABHashtable | null {
        GameConfigurationTextInput.jclinit();
        return GameConfigurationTextInput.jv_hashtable;
    }
    static set hashtable(value: ABHashtable | null) {
        GameConfigurationTextInput.jclinit();
        GameConfigurationTextInput.jv_hashtable = value;
    }
    static jclinit_hashtable(): void {
        GameConfigurationTextInput.jv_hashtable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    }
    @lazy static jv_SIMULATOR_IP: GameConfigurationTextInput | null = null;
    static get SIMULATOR_IP(): GameConfigurationTextInput | null {
        GameConfigurationTextInput.jclinit();
        return GameConfigurationTextInput.jv_SIMULATOR_IP;
    }
    static set SIMULATOR_IP(value: GameConfigurationTextInput | null) {
        GameConfigurationTextInput.jclinit();
        GameConfigurationTextInput.jv_SIMULATOR_IP = value;
    }
    static jclinit_SIMULATOR_IP(): void {
        GameConfigurationTextInput.jv_SIMULATOR_IP = new GameConfigurationTextInput().jinit_GameConfigurationTextInput_2("IP: ", "192.168.1.3");
    }
    @lazy static jv_SIMULATOR_PORT: GameConfigurationTextInput | null = null;
    static get SIMULATOR_PORT(): GameConfigurationTextInput | null {
        GameConfigurationTextInput.jclinit();
        return GameConfigurationTextInput.jv_SIMULATOR_PORT;
    }
    static set SIMULATOR_PORT(value: GameConfigurationTextInput | null) {
        GameConfigurationTextInput.jclinit();
        GameConfigurationTextInput.jv_SIMULATOR_PORT = value;
    }
    static jclinit_SIMULATOR_PORT(): void {
        GameConfigurationTextInput.jv_SIMULATOR_PORT = new GameConfigurationTextInput().jinit_GameConfigurationTextInput_2("Port: ", "8010");
    }
    label: string | null = null;
    text: string | null = null;

    jfields_GameConfigurationTextInput(): void {
    this.label = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.text = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    jinit_GameConfigurationTextInput_2(label: string | null, text: string | null): GameConfigurationTextInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GameConfigurationTextInput();
        this.setText(text); if (JThrowable.pending !== null) return this;
        this.setLabel(label); if (JThrowable.pending !== null) return this;
        GameConfigurationTextInput.hashtable!.put(this.getLabel(), this); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    static update(textField: TextField | null): void {
        if (JThrowable.pending !== null) return;
        let anyType: Object | null = changetype<Object | null>(textField!.getLabel()); if (JThrowable.pending !== null) return;
        let gameConfigurationTextInput: GameConfigurationTextInput | null = changetype<GameConfigurationTextInput | null>(GameConfigurationTextInput.hashtable!.get(anyType)); if (JThrowable.pending !== null) return;
        gameConfigurationTextInput!.setText(textField!.getString()); if (JThrowable.pending !== null) return;
    }
    

    setText(text: string | null): void {
        if (JThrowable.pending !== null) return;
        this.text = text;
    }
    

    getText(): string | null {
        return this.text;
    }
    

    setLabel(label: string | null): void {
        if (JThrowable.pending !== null) return;
        this.label = label;
    }
    

    getLabel(): string | null {
        return this.label;
    }
    

    static getHashtable(): ABHashtable | null {
        return GameConfigurationTextInput.hashtable;
    }
}

