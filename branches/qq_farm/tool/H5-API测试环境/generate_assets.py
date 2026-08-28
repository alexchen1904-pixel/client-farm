#coding=utf-8
#!/usr/bin/python
#python 2.7以上


import hashlib
import json
import os
import os.path
from pathlib import Path
import shutil
from optparse import OptionParser
import sys
import time
import zipfile
# from PIL import Image
import random

import mimetypes
# import boto3
import concurrent.futures
import subprocess
# import execjs
from datetime import datetime

import H5channal

def main():
    print("选择发布热更新：")
    configName = "ProjectConfig_formal.json"

    filenames = os.listdir("versionAssets")

    print("历史版本：")
    # 打印所有文件名
    for filename in filenames:
        print(filename)

    global version
    global ProjectConfig
    global cdnRoot
    global cdnRoot1
    version = input("输入发布版本号：*.*.* (年.月.日+序号)")
    versionval = version.replace(".", "")
    cdnRoot1 = "farmtest-" + datetime.now().strftime("%Y%m%d%H%M%S") + "-" + versionval
    cdnRoot = cdnRoot1

    with open(configName, "r+", encoding='utf-8') as f:
        ProjectConfig = json.loads(f.read())

    version_dir = os.path.join(os.getcwd(), 'versionAssets', cdnRoot1)

    if not os.path.exists(version_dir):
        #创建版本文件夹
        shutil.copytree(ProjectConfig["porject_root"] + "/build/web-mobile-test/", version_dir)
        print("发布完成。")
    else:
        print("当前版本资源已存在。")

    H5channal.main(version_dir)

    input("处理完成，输入任意键退出...")
    return True



# -------------- main --------------

if __name__ == '__main__':
    main()