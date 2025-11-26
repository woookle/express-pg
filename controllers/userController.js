import { query } from '../config/database.js';

export const getDashboard = async (req, res) => {
  try {
    // Можно добавить дополнительную логику для дашборда
    const userStats = await query(
      'SELECT COUNT(*) as total_posts FROM posts WHERE user_id = $1',
      [req.user.id]
    );

    res.json({
      success: true,
      message: 'Welcome to your dashboard!',
      data: {
        user: req.user,
        dashboard: {
          stats: {
            total_posts: parseInt(userStats.rows[0].total_posts) || 0,
            visits: 150,
            messages: 23,
            notifications: 5
          },
          welcome_message: `Hello, ${req.user.username}!`
        }
      }
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { username, email } = req.body;
    const userId = req.user.id;

    // Проверяем, не занят ли username или email другим пользователем
    if (username || email) {
      const userExists = await query(
        'SELECT id FROM users WHERE (username = $1 OR email = $2) AND id != $3',
        [username, email, userId]
      );

      if (userExists.rows.length > 0) {
        return res.status(409).json({
          success: false,
          error: 'Username or email already taken'
        });
      }
    }

    // Обновляем профиль
    const updateFields = [];
    const updateValues = [];
    let paramCount = 1;

    if (username) {
      updateFields.push(`username = $${paramCount}`);
      updateValues.push(username);
      paramCount++;
    }

    if (email) {
      updateFields.push(`email = $${paramCount}`);
      updateValues.push(email);
      paramCount++;
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No fields to update'
      });
    }

    updateValues.push(userId);
    const queryText = `
      UPDATE users 
      SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP 
      WHERE id = $${paramCount} 
      RETURNING id, username, email, created_at
    `;

    const result = await query(queryText, updateValues);
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: result.rows[0]
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};