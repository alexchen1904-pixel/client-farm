import os
import shutil

SCRIPT_DIR = os.path.dirname(os.path.realpath(__file__))

# 默认输入文件
default_input_file = os.path.join(SCRIPT_DIR, 'index.html')
# 默认渠道配置文件
default_appName_file = os.path.join(SCRIPT_DIR, 'appName.txt')
# 默认包名
H5AppName = 'Slot-H5'
# 默认 pixelID
pixelID = 'pixelID_12345'
# appConfig 前缀
appConfig = 'appConfig.'
# 需要复制到渠道目录的图标文件
channel_icon_files = [
    'apple-touch-icon-144x144',
    'apple-touch-icon-120x120',
    'apple-touch-icon-72x72',
    'apple-touch-icon-57x57',
    'favicon.ico',
]


def read_data_from_file(file_path):
    data = []

    with open(file_path, 'r', encoding='utf-8') as file:
        for line in file:
            line = line.strip()
            if line:
                parts = [part.strip() for part in line.split(',')]
                if len(parts) < 4:
                    continue
                key, value, pixelvalue, sameIcon = parts
                print('key=' + key + ' sameIcon=' + sameIcon)
                data.append([key, value, pixelvalue, sameIcon])

    return data


def copy_channel_resources(base_dir, channel_dir, same_icon_flag):
    if not os.path.exists(channel_dir):
        os.makedirs(channel_dir, exist_ok=True)

    # 找到外层的 appConfig.* 文件名
    appconfig_filename = None
    for item in os.listdir(base_dir):
        if item.startswith('appConfig.') and os.path.isfile(os.path.join(base_dir, item)):
            appconfig_filename = item
            break

    # 重命名 channel_dir 中的 appConfig 文件为与外层相同的文件名
    if appconfig_filename:
        for item in os.listdir(channel_dir):
            if item.startswith('appConfig') and os.path.isfile(os.path.join(channel_dir, item)):
                old_path = os.path.join(channel_dir, item)
                new_path = os.path.join(channel_dir, appconfig_filename)
                if old_path != new_path:
                    shutil.move(old_path, new_path)

    if same_icon_flag == '1':
        # 获取外层 base_dir 中实际存在的图标文件映射（前缀 -> 实际文件名）
        actual_icon_files = {}
        for item in os.listdir(base_dir):
            if os.path.isfile(os.path.join(base_dir, item)):
                for icon_prefix in channel_icon_files:
                    if item.startswith(icon_prefix):
                        actual_icon_files[icon_prefix] = item
                        break
        
        # 获取 101 文件夹中现有的图标文件（按前缀分类）
        existing_icons = {}
        for item in os.listdir(channel_dir):
            item_path = os.path.join(channel_dir, item)
            if os.path.isfile(item_path):
                for icon_prefix in channel_icon_files:
                    if item.startswith(icon_prefix):
                        existing_icons[icon_prefix] = item
                        break
        
        # 重命名 101 文件夹中的图标文件为外层的实际名称
        for icon_prefix, actual_name in actual_icon_files.items():
            if icon_prefix in existing_icons:
                old_name = existing_icons[icon_prefix]
                old_path = os.path.join(channel_dir, old_name)
                new_path = os.path.join(channel_dir, actual_name)
                if old_name != actual_name and os.path.isfile(old_path):
                    shutil.move(old_path, new_path)


def copy_and_replace_file(input_file, output_file, TextNameArr):
    with open(input_file, 'r', encoding='utf-8') as file:
        content = file.read()

    content = content.replace(H5AppName, TextNameArr[1])
    content = content.replace(pixelID, TextNameArr[2])
    content = content.replace(appConfig, "%s/%s" % (TextNameArr[0], appConfig))

    if TextNameArr[3] == '1':
        for item in channel_icon_files:
            content = content.replace(item, "%s/%s" % (TextNameArr[0], item))

    with open(output_file, 'w', encoding='utf-8') as file:
        file.write(content)


def batch_copy_and_replace_files(base_dir, appName_file_path=None):
    if appName_file_path is None:
        appName_file_path = default_appName_file

    input_file = os.path.join(base_dir, 'index.html')
    if not os.path.isfile(input_file):
        raise FileNotFoundError('index.html not found in %s' % base_dir)

    TextNameArr2 = read_data_from_file(appName_file_path)
    print(TextNameArr2)

    for TextNameArr in TextNameArr2:
        print(TextNameArr)
        channel_dir = os.path.join(base_dir, str(TextNameArr[0]))
        copy_channel_resources(base_dir, channel_dir, TextNameArr[3])

        file_name, file_extension = os.path.splitext(input_file)
        output_file = os.path.join(base_dir, "%s%s" % (TextNameArr[0], file_extension))
        copy_and_replace_file(input_file, output_file, TextNameArr)


def main(base_dir=None, appName_file_path=None):
    if base_dir is None:
        base_dir = SCRIPT_DIR
    batch_copy_and_replace_files(base_dir, appName_file_path)


if __name__ == '__main__':
    main()
